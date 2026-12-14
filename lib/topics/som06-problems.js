/* ============================================================
   TOPIC som-06 — Part 2: sections 6–10
   Bridge to torsion and shear design, nine solved problems,
   applications, formula summary and common mistakes.
   ============================================================ */

window.SOM06.sections.push(
{
  id: "gateway",
  title: "Where This Leads — From Beam Shear to Design Checks",
  sub: "τ = VQ/(Ib) is checked three ways in practice: material stress, fastener flow, and web stability.",
  html: String.raw`
<p>You can now compute the shear stress at any level of a rectangular, circular or I-section, and the shear flow along any longitudinal interface. Three design activities consume these numbers:</p>

<h3>1. Reinforced-concrete shear design</h3>
<p>Codes limit the nominal shear stress τv = V/(bd) and provide stirrups for the excess over the concrete's contribution. The parabolic τ distribution of this module explains <em>where</em> diagonal tension strikes (near the NA, at 45° principal tension from Topic 04) and why stirrups are spaced closest near the supports, where V — and hence the whole distribution — is largest.</p>

<h3>2. Plate girders and web buckling</h3>
<p>An I-section web carries ≈93% of the shear at τ up to V·QNA/(I·tw). Thin webs fail not by crushing but by <strong>buckling</strong>: the compressive principal stress (at −45° to the web, from Topic 04 pure-shear-like state) buckles the plate. Stiffeners and web thickness limits in codes come directly from this module's τmax.</p>

<h3>3. Connections and built-up members</h3>
<p>Flange–web welds, cover-plate screws, shear studs on composite beams and nails in built-up timber are all sized by q = VQ/I and s = F/q. The continuity of q across a junction (even where τ jumps) is the second most tested idea in this module.</p>

<h3>4. Torsion — the next module</h3>
<p>Module 07, Theory of Torsion, derives the companion formula τ = Tr/J for circular shafts. The patterns rhyme: a section property in the denominator (I or J), a linear/near-linear distribution, maximum at the extreme (torsion) or neutral axis (beam shear). Combined bending + torsion on a shaft surface then returns to Topic 04's principal stresses.</p>

<h3>5. Plate and shell shear flow</h3>
<p>For thin-walled sections (Part B), the same q = VQ/I becomes the shear flow along the centreline, and its moment about a point defines the <strong>shear centre</strong>. Open sections loaded away from the shear centre twist — the reason channels are loaded through hangers at the shear centre in practice.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Next module</b>
    <p><strong>Module 07 — Theory of Torsion</strong> derives τ = Tr/J and θ = TL/(GJ) for circular shafts, power transmission, and hollow-versus-solid efficiency. Keep the shaft surface element of Topic 04 in mind: bending σ and torsional τ meet there.</p>
  </div>
</div>
`
},

{
  id: "problems",
  title: "Solved Numerical Problems",
  sub: "Nine problems in four tiers — rectangular and circular distributions, I-section junction, built-up fasteners, and shear share by integration — each with Q stated explicitly.",
  html: String.raw`
<p>Work each problem on paper before opening the solution. In every case write τ = VQ/(Ib), state the level and its width b, compute Q as A′ȳ′ for the area on one side, then substitute. Units: V in N, lengths in mm, τ in MPa (N/mm²), q in N/mm.</p>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 1</span><span class="pt">Rectangular section — average, maximum and off-axis shear</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Section</span><span class="v">200 × 300 mm</span></div>
      <div><span class="k">Shear force</span><span class="v">V = 120 kN</span></div>
    </div>
    <p><strong>Required:</strong> τavg, τmax and its location, and τ at 100 mm from the neutral axis.</p>
    <details class="sol" open>
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Area and average: \(A=200\times300=60\,000\) mm², so \(\tau_{\text{avg}}=V/A=120\,000/60\,000=\) <strong>2.00 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Rectangle maximum: \(\tau_{\max}=1.5\,\tau_{\text{avg}}=\) <strong>3.00 MPa</strong> at the neutral axis. Check by formula: \(Q_{NA}=(200\times150)(75)=2.25\times10^6\) mm³, \(I=200(300)^3/12=4.50\times10^8\) mm⁴, \(\tau=VQ/(Ib)=120\,000(2.25\times10^6)/(4.50\times10^8\times200)=3.00\) MPa ✓.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>At \(y=100\) mm from the NA, equation (3) of the notes:
          <div class="math-block">\[ \tau=\tau_{\max}\left(1-\left(\frac{2y}{d}\right)^2\right)=3.00\left(1-\left(\frac{200}{300}\right)^2\right)=3.00(1-0.444)=\mathbf{1.67\ MPa} \]</div></div></div>
        <div class="answer"><span class="al">Answer</span> τavg = <b>2.00 MPa</b>; τmax = <b>3.00 MPa</b> at the NA; τ = <b>1.67 MPa</b> at 100 mm from the NA; τ = 0 at both extreme fibres.
          <div class="interpret">The parabola spends most of the depth near its peak: at one-third of the half-depth from the NA the stress is still 56% of maximum. That breadth is why stirrups must cover the full web depth, not just the neutral-axis region. Note τmax/τavg = 1.5 exactly, the rectangular shape factor.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 2</span><span class="pt">Shear flow at the neutral axis</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Section</span><span class="v">200 × 300 mm</span></div>
      <div><span class="k">Shear force</span><span class="v">V = 100 kN</span></div>
    </div>
    <p><strong>Required:</strong> the shear flow q at the neutral axis, and the corresponding shear stress.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>First moment of the half-section about the NA: \(Q_{NA}=(200\times150)(75)=\) <strong>2.25 × 10⁶ mm³</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Shear flow:
          <div class="math-block">\[ q=\frac{VQ}{I}=\frac{100\,000\times2.25\times10^6}{4.50\times10^8}=\mathbf{500\ N/mm} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Stress at the NA (b = 200 mm): \(\tau=q/b=500/200=\) <strong>2.50 MPa</strong> — which equals 1.5 × (100 000/60 000) ✓.</div></div>
        <div class="answer"><span class="al">Answer</span> q = <b>500 N/mm</b> along the neutral-axis level; τ = <b>2.50 MPa</b> there.
          <div class="interpret">Shear flow is a force per unit length: a longitudinal cut at the NA over 1 m must resist 500 kN. That is the quantity a glued or nailed longitudinal joint would have to transmit — the reason built-up sections are fastened along their interfaces, not just at the ends.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 3</span><span class="pt">Circular section — the 4/3 rule</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Diameter</span><span class="v">200 mm</span></div>
      <div><span class="k">Shear force</span><span class="v">V = 90 kN</span></div>
    </div>
    <p><strong>Required:</strong> τavg and τmax, with locations.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(A=\pi(200)^2/4=31\,416\) mm², so \(\tau_{\text{avg}}=90\,000/31\,416=\) <strong>2.86 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Circle maximum: \(\tau_{\max}=\tfrac43\tau_{\text{avg}}=1.333\times2.86=\) <strong>3.82 MPa</strong> at the centre (neutral axis). At the top and bottom points τ = 0.</div></div>
        <div class="answer"><span class="al">Answer</span> τavg = <b>2.86 MPa</b>; τmax = <b>3.82 MPa</b> at the centre.
          <div class="interpret">The 4/3 factor is smaller than the rectangle's 3/2 because the circle's width tapers toward the surfaces, shedding stress there. Timber poles and round steel bars in shear are checked with τmax = 4V/(3A) — a one-line examination answer.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 1</span><span class="pt">I-section — maximum web shear stress</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Flanges</span><span class="v">2 × (200 × 20 mm)</span></div>
      <div><span class="k">Web</span><span class="v">260 × 12 mm (300 mm overall depth)</span></div>
      <div><span class="k">Shear force</span><span class="v">V = 150 kN</span></div>
    </div>
    <p><strong>Required:</strong> I, Q at the NA, τmax in the web, the web's share of V, and τavg for comparison.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Second moment of area:
          <div class="math-block">\[ I=\frac{12(260)^3}{12}+2\left[\frac{200(20)^3}{12}+4000(140)^2\right]\approx\mathbf{1.746\times10^8\ mm^4} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>First moment at the NA: flange part \(Q_f=4000\times140=560\,000\) mm³; web part above the NA \((12\times130)(65)=101\,400\) mm³. Total \(Q_{NA}=\) <strong>661 400 mm³</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Web maximum (b = tw = 12 mm):
          <div class="math-block">\[ \tau_{\max}=\frac{VQ_{NA}}{I\,t_w}=\frac{150\,000\times661\,400}{1.746\times10^8\times12}=\mathbf{47.3\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>For comparison, τavg = V/A with A = 2(4000) + 3120 = 11 120 mm² gives only <strong>13.5 MPa</strong> — 3.5 times smaller. Integrating τ over the web (Competitive 1 method) gives the web share ≈ <strong>93%</strong> of V.</div></div>
        <div class="answer"><span class="al">Answer</span> I = <b>1.746 × 10⁸ mm⁴</b>; τmax = <b>47.3 MPa</b> at the NA in the web; web carries ≈<b>93%</b> of the shear; τavg = 13.5 MPa is <em>not</em> the design stress.
          <div class="interpret">Using V/A for an I-section underestimates the web shear by a factor of 3.5. The flanges are sized by bending; the web — 28% of the area — carries 93% of the shear. That is the economic logic of the I-shape, and also why thin webs need stiffeners against buckling.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 2</span><span class="pt">Flange–web junction — the stress jump and continuous flow</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Section</span><span class="v">As Intermediate 1 (I = 1.746 × 10⁸ mm⁴)</span></div>
      <div><span class="k">Shear force</span><span class="v">V = 150 kN</span></div>
    </div>
    <p><strong>Required:</strong> τ just below the junction in the web and just above it in the flange, the shear flow at the junction, and an explanation of the jump.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>At the junction the first moment is the flange's: \(Q_j=4000\times140=\) <strong>560 000 mm³</strong> (same from either side).</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Web side (b = 12 mm):
          <div class="math-block">\[ \tau_{\text{web}}=\frac{150\,000\times560\,000}{1.746\times10^8\times12}=\mathbf{40.1\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Flange side (b = 200 mm):
          <div class="math-block">\[ \tau_{\text{flange}}=\frac{150\,000\times560\,000}{1.746\times10^8\times200}=\mathbf{2.40\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Shear flow at the junction (continuous): \(q=VQ_j/I=150\,000\times560\,000/1.746\times10^8=\) <strong>481 N/mm</strong>. Check: q = τ·b on both sides (40.1 × 12 = 481; 2.40 × 200 = 481 ✓).</div></div>
        <div class="answer"><span class="al">Answer</span> τweb = <b>40.1 MPa</b>, τflange = <b>2.40 MPa</b> (ratio bf/tw = 16.7); q = <b>481 N/mm</b> on both sides.
          <div class="interpret">The stress jumps because the width jumps; the flow does not, because q = VQ/I contains no b. The flange–web weld must transmit 481 N/mm even though the flange's vertical shear stress is only 2.4 MPa — the weld force is a <em>flow</em>, not a stress. This distinction is the conceptual heart of the module.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 1</span><span class="pt">The level where τ equals the average</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Section</span><span class="v">200 × 300 mm rectangle</span></div>
      <div><span class="k">Shear force</span><span class="v">V = 100 kN</span></div>
    </div>
    <p><strong>Required:</strong> the levels (from the NA and from the top) where τ = τavg, and τ at those levels by direct formula.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(\tau_{\text{avg}}=100\,000/60\,000=\) <strong>1.667 MPa</strong>; \(\tau_{\max}=1.5\times1.667=\) <strong>2.50 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Set the parabola equal to the average:
          <div class="math-block">\[ \tau_{\max}\left(1-\frac{4y^2}{d^2}\right)=\frac{\tau_{\max}}{1.5}\quad\Longrightarrow\quad 1-\frac{4y^2}{d^2}=\frac{2}{3}\quad\Longrightarrow\quad \frac{4y^2}{d^2}=\frac{1}{3} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>\(y=d/(2\sqrt3)=300/(2\times1.732)=\) <strong>86.6 mm from the NA</strong>, i.e. 150 − 86.6 = <strong>63.4 mm from the top fibre</strong> (and symmetrically from the bottom).</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Direct check at y = 86.6: \(Q=b(150-86.6)(86.6/2+75)=200(63.4)(118.3)=1.500\times10^6\) mm³; \(\tau=100\,000(1.500\times10^6)/(4.50\times10^8\times200)=1.667\) MPa ✓.</div></div>
        <div class="answer"><span class="al">Answer</span> τ = τavg at <b>±86.6 mm from the NA</b> (63.4 mm from each extreme fibre), independent of V.
          <div class="interpret">The level depends only on the shape (d/(2√3) ≈ 0.289d), not on the load — V cancels. Inside ±86.6 mm the true shear exceeds the code average; outside it is below. Stirrup design that assumes uniform τ is therefore conservative near the NA and slightly unconservative near the surfaces, which codes absorb in their factors.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 2</span><span class="pt">Nailed built-up beam — fastener spacing</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Built-up section</span><span class="v">Two 200 × 50 mm planks (200 × 100 overall)</span></div>
      <div><span class="k">Shear force</span><span class="v">V = 24 kN</span></div>
      <div><span class="k">Nail resistance</span><span class="v">5.4 kN per nail, one nail per section</span></div>
    </div>
    <p><strong>Required:</strong> the shear flow at the interface, the nail spacing, and the interface shear stress.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(I=200(100)^3/12=\) <strong>16.67 × 10⁶ mm⁴</strong>. First moment of one plank about the NA: \(Q=(200\times50)(25)=\) <strong>250 000 mm³</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Shear flow at the interface:
          <div class="math-block">\[ q=\frac{VQ}{I}=\frac{24\,000\times250\,000}{16.67\times10^6}=\mathbf{360\ N/mm} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Spacing for one 5.4 kN nail per section: \(s=F/q=5400/360=\) <strong>15 mm</strong>. (With two nails per section at 3.6 kN each, s = 7200/360 = 20 mm.)</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Interface stress in the equivalent solid section: \(\tau=q/b=360/200=\) <strong>1.80 MPa</strong> — the NA shear stress of the 200 × 100 rectangle (1.5 × 24 000/20 000 = 1.80 ✓).</div></div>
        <div class="answer"><span class="al">Answer</span> q = <b>360 N/mm</b>; spacing <b>15 mm</b> for one 5.4 kN nail per section; interface τ = <b>1.80 MPa</b>.
          <div class="interpret">The fasteners do not resist "the shear force V" — they resist the flow q along the interface, which is why spacing varies along a real beam (closer where V is larger). At 15 mm spacing the nailing is dense, as it should be: the interface at the NA carries the maximum flow in the section.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 1</span><span class="pt">How much shear does the web really carry? (integration)</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Section</span><span class="v">As Intermediate 1: flanges 2×(200×20), web 260×12, I = 1.746 × 10⁸ mm⁴</span></div>
      <div><span class="k">Shear force</span><span class="v">V = 150 kN</span></div>
    </div>
    <p><strong>Required:</strong> the vertical shear carried by the web and by the two flanges (integrate τ = VQ/(I·tw) over the web depth).</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>In the web (\(|y| \le 130\) mm from the NA): \(Q(y)=Q_f+Q_w(y)=560\,000+6(130^2-y^2)\) mm³, and \(\tau(y)=VQ(y)/(I\,t_w)\).</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Web shear = ∫τ·tw dy over the web:
          <div class="math-block">\[ V_{\text{web}}=\frac{V}{I}\int_{-130}^{130}Q(y)\,dy=\frac{V}{I}\int_{-130}^{130}\left[661\,400-6y^2\right]dy \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>\(\int_{-130}^{130}[661\,400-6y^2]dy = 661\,400(260)-6\cdot\frac{2(130)^3}{3}=171\,964\,000-8\,783\,200=163\,180\,800\) mm⁴.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>\(V_{\text{web}}=150\,000\times163\,180\,800/1.746\times10^8=\) <strong>140.2 kN</strong> (93.4% of V). Flanges carry the remaining <strong>9.8 kN</strong> (6.6%) as vertical shear.</div></div>
        <div class="answer"><span class="al">Answer</span> Web: <b>140.2 kN (93.4%)</b>; flanges together: <b>9.8 kN (6.6%)</b> of the 150 kN shear.
          <div class="interpret">This is why codes approximate an I-section's shear capacity from the web alone (often 90–95%): the flanges are bending material. It is also why a thin web buckles while the stocky flanges do not — the web carries nearly all the shear on a small area, at τmax = 47.3 MPa here.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 2</span><span class="pt">T-section — neutral axis, junction, and NA shear</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Flange</span><span class="v">200 × 20 mm (top)</span></div>
      <div><span class="k">Stem</span><span class="v">280 × 12 mm (300 mm overall)</span></div>
      <div><span class="k">Shear force</span><span class="v">V = 120 kN</span></div>
    </div>
    <p><strong>Required:</strong> the neutral-axis position, I, τ at the NA, and τ on both sides of the flange–stem junction.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Centroid from the bottom (stem centroid at 140 mm, flange centroid at 290 mm; areas 3360 and 4000 mm²):
          <div class="math-block">\[ \bar{y}=\frac{3360(140)+4000(290)}{7360}=\mathbf{221.5\ mm\ from\ the\ bottom}\;(78.5\ \text{mm from the top}) \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>\(I=\frac{12(280)^3}{12}+3360(221.5-140)^2+\frac{200(20)^3}{12}+4000(290-221.5)^2\approx\) <strong>6.32 × 10⁷ mm⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>At the NA (in the stem, b = 12 mm): \(Q_{NA}=12(221.5)(221.5/2)=294\,300\) mm³ approx. (area below the NA × its centroid distance), so
          <div class="math-block">\[ \tau_{NA}=\frac{120\,000\times294\,300}{6.32\times10^7\times12}\approx\mathbf{46.6\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>At the junction (58.5 mm above the NA): \(Q_j=4000\times68.5=273\,900\) mm³ (flange only). Stem side: \(\tau=120\,000(273\,900)/(6.32\times10^7\times12)=\) <strong>43.4 MPa</strong>. Flange side: \(\tau=120\,000(273\,900)/(6.32\times10^7\times200)=\) <strong>2.60 MPa</strong>. Flow q = 120 000 × 273 900 / 6.32 × 10⁷ = 520 N/mm both sides ✓.</div></div>
        <div class="answer"><span class="al">Answer</span> NA at <b>221.5 mm from the bottom</b>; I = <b>6.32 × 10⁷ mm⁴</b>; τNA = <b>46.6 MPa</b>; junction τ = <b>43.4 MPa</b> (stem) / <b>2.60 MPa</b> (flange), q = 520 N/mm.
          <div class="interpret">The NA sits high (near the flange) because the flange dominates the area — the mirror of an I-section. Maximum shear is still at the NA in the stem; the junction jump (×200/12 = 16.7) again separates stress from flow. Note τNA (46.6) is only slightly above the junction stem value (43.4): in a T the web distribution is nearly uniform over much of its depth.</div>
        </div>
      </div>
    </details>
  </div>
</div>
`
},

{
  id: "applications",
  title: "Practical Civil Engineering Applications",
  sub: "Stirrups, web buckling, shear studs, welds and crack diagnosis — where τ = VQ/(Ib) is checked daily.",
  html: String.raw`
<p>Every code shear check is this module's formula in uniform. The examples below name the decision each calculation controls.</p>

<h3>1. Stirrup design in RC beams</h3>
<p>The nominal shear stress τv = V/(bd) is compared with the concrete's capacity; stirrups carry the excess. The parabolic distribution explains both the 45° diagonal-crack pattern (Topic 04 principal tension near the NA) and why codes spread stirrups over the whole depth. Curtailment points follow where the diagonal tension falls below the concrete strength.</p>

<h3>2. Steel plate girders — web buckling</h3>
<p>The web carries ≈93% of the shear at τmax = V·QNA/(I·tw). Thin webs buckle under the compressive principal stress before yielding, so codes limit the web slenderness (d/tw) or require transverse stiffeners. Girder depth is chosen partly to keep τmax acceptable without stiffeners.</p>

<h3>3. Flange–web welds</h3>
<p>The weld joining flange to web transmits q = VQ/I continuously — at the junction of Intermediate 2, 481 N/mm for a 150 kN shear. Weld size and the choice between continuous fillet and intermittent welds follow directly from q, not from the flange's tiny vertical τ.</p>

<h3>4. Composite steel–concrete beams — shear studs</h3>
<p>Headed studs connect the slab to the top flange. Their horizontal shear per unit length is q = VQ/I with Q the first moment of the concrete slab (transformed section, Module 02). Stud spacing s = (resistance per stud)/q follows the same built-up-member rule as the nailed planks.</p>

<h3>5. Built-up timber members</h3>
<p>Flitch beams, boxed beams and nailed built-up columns are sized by interface shear flow. The plank example of Advanced 2 is the standard examination pattern — and a real detailing check for timber joists joined with screws or bolts.</p>

<h3>6. Crane girders and moving loads</h3>
<p>A crane wheel load near a support produces maximum V (hence maximum τ and q) at that support. End stiffeners, web-to-flange welds and bearing stiffeners are checked at the support section — the shear analogue of the moment envelope of Module 03.</p>

<h3>7. Water tanks and walls with construction joints</h3>
<p>Horizontal shear flow along lift planes and around openings in tank walls must be transferred by joint reinforcement and shear keys. The flow distribution (maximum at the level of maximum Q) tells the detailer where the keys earn their keep.</p>

<h3>8. Failure diagnosis</h3>
<p>Horizontal cracks along the neutral axis indicate longitudinal shear failure (the layers are sliding); 45° diagonal cracks indicate principal-tension failure from the shear stress; vertical cracks at midspan indicate pure bending. The distribution in this module reads the failure mode from the crack map.</p>

<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">The design habit for this module</b>
    <p>Write τ = VQ/(Ib) and q = VQ/I; state the level and its width; compute Q for the area on one side. Then decide: material stress (τ), fastener force (q), or stability (web τmax). Three questions, one formula.</p>
  </div>
</div>
`
},

{
  id: "formulas",
  title: "Important Formulas & Shortcuts",
  sub: "The shear-stress law, shape factors, junction flows and fastener spacing on one sheet.",
  html: String.raw`
<h3>Core formulas</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Formula</th><th>Conditions / notes</th></tr></thead>
  <tbody>
    <tr><td>Shear stress at a level</td><td class="num">τ = VQ/(Ib)</td><td>b = width AT the level; Q = first moment of area on one side</td></tr>
    <tr><td>Shear flow</td><td class="num">q = VQ/I</td><td>Force/length along a longitudinal interface; continuous across junctions</td></tr>
    <tr><td>First moment</td><td class="num">Q = A′ȳ′</td><td>Area above (or below) the level, centroid from NA</td></tr>
    <tr><td>Average shear stress</td><td class="num">τavg = V/A</td><td>First estimate only; true max exceeds it (see factors)</td></tr>
    <tr><td>Fastener spacing</td><td class="num">s = F/q = FI/(VQ)</td><td>F = resistance of one fastener/group per section</td></tr>
  </tbody>
</table>
</div>

<h3>Standard-section maxima</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Section</th><th>τmax</th><th>Distribution</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Rectangle b×d</td><td class="num">1.5 V/A at NA</td><td>Parabola, 0 at fibres</td><td>τ = τavg at |y| = d/(2√3)</td></tr>
    <tr><td>Circle diameter d</td><td class="num">(4/3) V/A at centre</td><td>Flattened parabola</td><td>0 at top/bottom points</td></tr>
    <tr><td>I-section web</td><td class="num">V·QNA/(I·tw)</td><td>Near-parabolic in web</td><td>Web carries ≈93% of V</td></tr>
    <tr><td>Junction (width change)</td><td class="num">τ jumps × (b1/b2)</td><td>q continuous</td><td>Check both sides</td></tr>
  </tbody>
</table>
</div>

<h3>Shortcuts and sanity checks</h3>
<ul>
  <li><strong>Rectangle:</strong> τmax = 3V/(2bd) — one line, no Q needed.</li>
  <li><strong>Circle:</strong> τmax = 4V/(3A) = 16V/(3πd²).</li>
  <li><strong>Q at NA (rectangle):</strong> (bd/2)(d/4) = bd²/8 — memorise it; half the section problems use it.</li>
  <li><strong>Flow continuity:</strong> q = τ·b must match on both sides of any junction — a free check.</li>
  <li><strong>Zero check:</strong> τ = 0 at every free surface (top/bottom fibres). Non-zero there means wrong Q or b.</li>
  <li><strong>Units:</strong> V (N) × Q (mm³) / [I (mm⁴) × b (mm)] = N/mm² = MPa. q = VQ/I is in N/mm.</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Stress for material, flow for fasteners</b>
    <p>τ = VQ/(Ib) checks the material; q = VQ/I sizes the connection. Examinations alternate between the two without warning — look at what is being asked (stress in MPa vs force per spacing) before choosing.</p>
  </div>
</div>
`
},

{
  id: "mistakes",
  title: "Common Mistakes",
  sub: "Wrong width, wrong Q, junction blindness, and flow/stress mix-ups.",
  html: String.raw`
<p>Shear-stress questions have a small set of recurring traps. Each item states the error, why it happens, and the correction.</p>

<h3>1. Using the flange width in the web (or vice versa)</h3>
<p><strong>Wrong:</strong> τ at the NA of an I-section computed with b = flange width. <strong>Right:</strong> b is the width <em>at the level</em> — tw in the web. The error understates τ by bf/tw (here ×16.7).</p>

<h3>2. Q computed for the wrong area</h3>
<p><strong>Wrong:</strong> Q of the whole section, or of the area below the <em>bottom</em> fibre. <strong>Right:</strong> Q = A′ȳ′ for the area between the level and one extreme fibre (above or below — same Q by the complementary-area property about the NA for the level's own side).</p>

<h3>3. Assuming τmax = τavg</h3>
<p>τ = V/A is only the average. Rectangles peak at 1.5×, circles at 4/3×, I-webs higher still. <strong>Right:</strong> multiply by the shape factor or compute VQ/(Ib) at the NA.</p>

<h3>4. Forgetting τ = 0 at the extreme fibres</h3>
<p>A computed non-zero τ at the top fibre means Q or b is wrong (Q → 0 at a free surface). Use it as a boundary check on every distribution.</p>

<h3>5. Junction blindness — quoting one side only</h3>
<p>At a flange–web junction τ jumps while q does not. <strong>Right:</strong> compute τweb and τflange separately and verify q = τ·b matches. Questions often ask for the <em>weld</em> force (q), not either τ.</p>

<h3>6. Confusing shear flow with shear stress</h3>
<p>q (N/mm) is a force per unit length along the beam; τ (MPa) is a stress. Spacing fasteners with τ instead of q gives nonsense units. <strong>Right:</strong> s = F/q with q in N/mm and F in N.</p>

<h3>7. Inverting the spacing formula</h3>
<p>s = F/q, not q/F. Larger allowable fastener force F means <em>wider</em> spacing; larger flow q means <em>closer</em>. Sanity-check the direction before submitting.</p>

<h3>8. Wrong Q at the neutral axis for rectangles</h3>
<p>QNA = (bd/2)(d/4) = bd²/8 (half-area × its centroid distance d/4 from the NA). Using the full depth or the centroid from the top is a recurring slip.</p>

<h3>9. Circle factor mixed up (4/3 vs 3/2)</h3>
<p>Rectangle: 3/2. Circle: 4/3. Swapping them is a 12% error that examinations are designed to catch. The circle tapers, so its factor is smaller.</p>

<h3>10. I-section "average" used as design stress</h3>
<p>V/A for an I-section (13.5 MPa in Intermediate 1) understates the web maximum (47.3 MPa) by 3.5×. <strong>Right:</strong> τmax = V·QNA/(I·tw) in the web; flanges are bending material.</p>

<h3>11. Units: m vs mm</h3>
<p>Q/I has units 1/length; τ needs V, Q, I, b consistently in N and mm (or m). Mixing metres for I with millimetres for b introduces 1000× errors. Convert everything to mm + N before substituting.</p>

<h3>12. Maximum shear taken at the extreme fibre</h3>
<p>For standard sections τ is maximum at the NA and zero at the fibres — the reverse of bending stress. Placing the maximum at the surface (by bending-stress habit) inverts the whole distribution.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">A five-second self-check</b>
    <p>(1) Level and its width b stated? (2) Q from one side only? (3) τ = 0 at free surfaces? (4) q continuous at junctions? (5) Units N/mm²? Five questions catch almost every error in this topic.</p>
  </div>
</div>
`
}
);
