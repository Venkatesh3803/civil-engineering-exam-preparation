/* ============================================================
   TOPIC som-04 — Part 2: sections 7–11
   Bridge to bending theory, nine solved problems, applications,
   formula summary and common mistakes.
   ============================================================ */

window.SOM04.sections.push(
{
  id: "gateway",
  title: "Where This Leads — From Stress States to Beam Behaviour",
  sub: "Principle stresses explain cracks, shear failure and shaft design — the ideas the next modules use.",
  html: String.raw`
<p>You can now take any plane stress state and find its extreme normal stresses, its extreme shears, and the stresses on any plane. That is a complete local theory of stress. Its power appears when it is applied to the beam and shaft elements of Modules 03 and 07.</p>

<h3>1. Why beams crack diagonally — Module 05 and 06</h3>
<p>Into a beam, the bending stress σ = My/I varies with depth while the transverse shear stress τ = VQ/(Ib) is largest at the neutral axis. At mid-depth the element carries almost pure shear, whose principal stresses are ±τ at 45°. Concrete, weak in tension, cracks perpendicular to the tensile principal stress — hence the famous 45° diagonal-tension cracks in beams without shear reinforcement. Stirrups are placed to carry that principal tension. Module 06 derives τ(y) in full; this module explains what τ <em>does</em> to the material.</p>

<h3>2. Failure theories</h3>
<p>Every classical failure criterion is a statement about principal stresses: Rankine (max σ1), Tresca (max shear = τabs), von Mises (distortional energy in σ1, σ2). The absolute-maximum-shear distinction of Section 4 is precisely the difference between in-plane and Tresca checks.</p>

<h3>3. Shafts and torsion — Module 07</h3>
<p>A shaft surface element carries bending σ and torsional τ together (Case 5). Its principal stresses σ/2 ± √((σ/2)² + τ²) govern ductile design, and the 45° principal plane explains the helical fracture of brittle shafts in torsion. Module 07 designs the shaft diameter from exactly these numbers.</p>

<h3>4. Soil failure and earth pressure — Part B</h3>
<p>In soil mechanics the stress element at failure has Mohr's circle tangent to the strength envelope. The tangency point gives the failure plane orientation and the active/passive pressures. The circle you draw here by hand becomes the working tool of geotechnical design.</p>

<h3>5. Three-dimensional stress</h3>
<p>Real points often have σz ≠ 0 (confined concrete, thick cylinders). The transformation generalises: three Mohr circles for the three principal pairs, and the absolute maximum shear from the largest. Module 10 (cylinders) uses this for thick-wall Lamé stresses.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Next module</b>
    <p><strong>Module 05 — Theory of Bending &amp; Bending Stresses</strong> derives σ = My/I from the strain distribution, locates the neutral axis for general sections, and designs beams by section modulus. The σx of this module becomes the bending stress; the principal-stress machinery then judges the surface element.</p>
  </div>
</div>
`
},

{
  id: "problems",
  title: "Solved Numerical Problems",
  sub: "Nine problems in four tiers — transformation, principals, extreme shears, Mohr construction and combined loading — each checked with the invariant σ1 + σ2 = σx + σy.",
  html: String.raw`
<p>Work each problem on paper before opening the solution. In every case: state the sign convention, compute C and A first, then R, then θp. Finish by checking σ1 + σ2 = σx + σy. All stresses below are in MPa, tension positive, θ counter-clockwise from x.</p>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 1</span><span class="pt">Stresses on an inclined plane</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">σx</span><span class="v">80 MPa</span></div>
      <div><span class="k">σy</span><span class="v">20 MPa</span></div>
      <div><span class="k">τxy</span><span class="v">30 MPa</span></div>
      <div><span class="k">Plane</span><span class="v">θ = 30°</span></div>
    </div>
    <p><strong>Required:</strong> σx′, σy′ and τx′y′ on the plane at θ = 30° and its perpendicular.</p>
    <details class="sol" open>
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Centre and difference: \(C=(80+20)/2=\) <strong>50 MPa</strong>, \(A=(80-20)/2=\) <strong>30 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>At θ = 30°, 2θ = 60° (cos = 0.500, sin = 0.866):
          <div class="math-block">\[ \sigma_{x'}=50+30(0.500)+30(0.866)=50+15+26.0=\mathbf{91.0\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Shear on the same plane:
          <div class="math-block">\[ \tau_{x'y'}=-30(0.866)+30(0.500)=-26.0+15=\mathbf{-11.0\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Perpendicular plane from the invariant: σy′ = (σx + σy) − σx′ = 100 − 91.0 = <strong>9.0 MPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> σx′ = <b>91.0 MPa</b>, σy′ = <b>9.0 MPa</b>, τx′y′ = <b>−11.0 MPa</b>.
          <div class="interpret">The negative shear means τ acts opposite to the positive y′ direction on this plane. The invariant check (91.0 + 9.0 = 100 = 80 + 20) confirms the arithmetic. Note that σx′ (91.0) is close to σ1 (92.4): θ = 30° is near the principal plane θp = 22.5°, so the shear is small.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 2</span><span class="pt">Principal stresses with negative shear</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">σx</span><span class="v">100 MPa</span></div>
      <div><span class="k">σy</span><span class="v">40 MPa</span></div>
      <div><span class="k">τxy</span><span class="v">−30 MPa</span></div>
    </div>
    <p><strong>Required:</strong> the principal stresses and the principal planes.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(C=(100+40)/2=\) <strong>70 MPa</strong>, \(A=(100-40)/2=\) <strong>30 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Radius: \(R=\sqrt{30^2+(-30)^2}=\sqrt{1800}=\) <strong>42.4 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Principal stresses:
          <div class="math-block">\[ \sigma_1=70+42.4=\mathbf{112.4\ MPa},\qquad \sigma_2=70-42.4=\mathbf{27.6\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Principal plane for σ1:
          <div class="math-block">\[ \theta_p=\tfrac12\operatorname{atan2}(2(-30),\,100-40)=\tfrac12\operatorname{atan2}(-60,60)=\mathbf{-22.5^\circ} \]</div>
          (i.e. 22.5° clockwise from x). The other principal plane is at −22.5° + 90° = 67.5°.</div></div>
        <div class="answer"><span class="al">Answer</span> σ1 = <b>112.4 MPa</b> at θ = <b>−22.5°</b>; σ2 = <b>27.6 MPa</b> at θ = <b>67.5°</b>; shear is zero on both planes.
          <div class="interpret">Check: 112.4 + 27.6 = 140 = 100 + 40 ✓. The negative τxy rotates σ1 clockwise — the sign of θp follows the sign of τxy when σx &gt; σy. Substituting θ = −22.5° into the transformation equations returns τ = 0 and σx′ = 112.4 MPa, as it must.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 3</span><span class="pt">Pure shear element</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">σx = σy</span><span class="v">0</span></div>
      <div><span class="k">τxy</span><span class="v">50 MPa</span></div>
    </div>
    <p><strong>Required:</strong> the principal stresses, their planes, and the maximum in-plane shear stress.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(C=(0+0)/2=0\), \(A=0\), so \(R=\sqrt{0+50^2}=\) <strong>50 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>
          <div class="math-block">\[ \sigma_1=0+50=\mathbf{+50\ MPa},\qquad \sigma_2=0-50=\mathbf{-50\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>
          <div class="math-block">\[ \theta_p=\tfrac12\operatorname{atan2}(100,0)=\mathbf{45^\circ} \]</div>
          The σ1 plane is at +45° to x; σ2 (−50 MPa) acts at −45° (or 135°).</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Maximum in-plane shear = R = <strong>50 MPa</strong>, acting on the original element faces (θ = 0°), where σ = C = 0.</div></div>
        <div class="answer"><span class="al">Answer</span> σ1 = <b>+50 MPa</b> at 45°, σ2 = <b>−50 MPa</b> at −45°; τin-plane,max = <b>50 MPa</b> on the original faces.
          <div class="interpret">Pure shear is equal tension and compression on planes at 45°. This is the stress state at the surface of a shaft in pure torsion: a brittle shaft therefore fails on a 45° helical surface (where σ1 = +τ is tensile), while a ductile shaft fails on the transverse plane of maximum shear. One element, two very different fractures.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 1</span><span class="pt">In-plane vs absolute maximum shear</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">σx</span><span class="v">90 MPa</span></div>
      <div><span class="k">σy</span><span class="v">30 MPa</span></div>
      <div><span class="k">τxy</span><span class="v">20 MPa</span></div>
    </div>
    <p><strong>Required:</strong> the principal stresses and planes, the maximum in-plane shear, and the absolute maximum shear stress.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(C=(90+30)/2=\) <strong>60 MPa</strong>, \(A=(90-30)/2=\) <strong>30 MPa</strong>, \(R=\sqrt{30^2+20^2}=\sqrt{1300}=\) <strong>36.1 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Principal stresses:
          <div class="math-block">\[ \sigma_1=60+36.1=\mathbf{96.1\ MPa},\qquad \sigma_2=60-36.1=\mathbf{23.9\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Principal plane:
          <div class="math-block">\[ \theta_p=\tfrac12\operatorname{atan2}(40,60)=16.9^\circ \]</div>
          Maximum in-plane shear = R = <strong>36.1 MPa</strong> at θ = 16.9° − 45° = −28.1° (and the perpendicular plane).</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Both principals are tensile. With σ3 = 0 the three principals are 96.1, 23.9, 0. Hence
          <div class="math-block">\[ \tau_{\text{abs}}=\frac{96.1-0}{2}=\mathbf{48.0\ MPa} \]</div>
          acting on planes perpendicular to the σ1 direction and at 45° to the z-axis (out of plane).</div></div>
        <div class="answer"><span class="al">Answer</span> σ1 = <b>96.1 MPa</b> at 16.9°, σ2 = <b>23.9 MPa</b>; τin-plane,max = <b>36.1 MPa</b>; τabsolute = <b>48.0 MPa</b> (out of plane).
          <div class="interpret">Check: 96.1 + 23.9 = 120 = 90 + 30 ✓. The absolute maximum shear exceeds the in-plane maximum because both principals are tensile — the largest gap is between σ1 and the zero out-of-plane stress. This is the competitive trap: answering 36.1 MPa for "maximum shear stress" without qualification is wrong for Tresca.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 2</span><span class="pt">Principal plane and the plane of maximum shear</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">σx</span><span class="v">50 MPa</span></div>
      <div><span class="k">σy</span><span class="v">−30 MPa</span></div>
      <div><span class="k">τxy</span><span class="v">40 MPa</span></div>
    </div>
    <p><strong>Required:</strong> σ1, σ2, θp, and the plane(s) of maximum in-plane shear with the normal stress there.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(C=(50-30)/2=\) <strong>10 MPa</strong>, \(A=(50+30)/2=\) <strong>40 MPa</strong>, \(R=\sqrt{40^2+40^2}=\) <strong>56.6 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>
          <div class="math-block">\[ \sigma_1=10+56.6=\mathbf{66.6\ MPa},\qquad \sigma_2=10-56.6=\mathbf{-46.6\ MPa} \]</div>
          <div class="math-block">\[ \theta_p=\tfrac12\operatorname{atan2}(80,80)=\mathbf{22.5^\circ} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Maximum in-plane shear planes at θp ± 45° = <strong>67.5°</strong> and <strong>−22.5°</strong>. On both, σ = C = <strong>10 MPa</strong> and |τ| = R = <strong>56.6 MPa</strong> (positive at −22.5°, negative at 67.5°).</div></div>
        <div class="answer"><span class="al">Answer</span> σ1 = <b>66.6 MPa</b> at 22.5°, σ2 = <b>−46.6 MPa</b> at 112.5°; τin-plane,max = <b>56.6 MPa</b> at −22.5°/67.5° with σ = 10 MPa there.
          <div class="interpret">Check: 66.6 − 46.6 = 20 = 50 − 30 ✓. σ2 is compressive, so the in-plane maximum shear is also the absolute maximum shear (principals of opposite signs). Substituting θ = −22.5° into (3)–(5) gives σ = 10 MPa and τ = +56.6 MPa, confirming the result directly.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 1</span><span class="pt">Mohr's circle constructed by hand</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">σx</span><span class="v">70 MPa</span></div>
      <div><span class="k">σy</span><span class="v">10 MPa</span></div>
      <div><span class="k">τxy</span><span class="v">−40 MPa</span></div>
    </div>
    <p><strong>Required:</strong> construct Mohr's circle, and read off σ1, σ2, θp and τin-plane,max. (τ plotted positive upward; Y = (σy, −τxy).)</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Plot X = (σx, τxy) = <strong>(70, −40)</strong> — below the σ-axis because τxy is negative. Plot Y = (σy, −τxy) = <strong>(10, +40)</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Centre C = midpoint of XY: \(((70+10)/2,\ 0)=\) <strong>(40, 0)</strong>. Radius to X: \(\sqrt{(70-40)^2+40^2}=\sqrt{900+1600}=\) <strong>50 MPa</strong>. Draw the circle centre C radius 50.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Read the σ-axis crossings: σ1 = 40 + 50 = <strong>90 MPa</strong>, σ2 = 40 − 50 = <strong>−10 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>The radius CX points at angle atan2(−40, 30) = −53.1° (below the σ-axis). Bringing CX onto the σ1 radius means rotating through 53.1° = 2|θp| on the circle, in the counter-clockwise plot sense — so the element rotation is clockwise, θp negative:
          <div class="math-block">\[ \theta_p=\tfrac12\operatorname{atan2}(2(-40),\,70-10)=\tfrac12\operatorname{atan2}(-80,60)=\mathbf{-26.6^\circ} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>Top of the circle: τin-plane,max = R = <strong>50 MPa</strong> at σ = C = 40 MPa, on planes at θp ± 45°.</div></div>
        <div class="answer"><span class="al">Answer</span> C = <b>40 MPa</b>, R = <b>50 MPa</b>; σ1 = <b>90 MPa</b>, σ2 = <b>−10 MPa</b>, θp = <b>−26.6°</b>; τin-plane,max = <b>50 MPa</b>.
          <div class="interpret">Check: 90 + (−10) = 80 = 70 + 10 ✓. The 30–40–50 triangle makes this circle drawable with a scale ruler; in the examination, always cross-check the graphical σ1, σ2 against C ± R. Substituting θ = −26.6° into the transformation equations gives τ = 0 and σx′ = 90 MPa ✓.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 2</span><span class="pt">Biaxial compression — the out-of-plane maximum shear</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">σx</span><span class="v">−80 MPa</span></div>
      <div><span class="k">σy</span><span class="v">−30 MPa</span></div>
      <div><span class="k">τxy</span><span class="v">15 MPa</span></div>
    </div>
    <p><strong>Required:</strong> the principal stresses and planes, the maximum in-plane shear, and the absolute maximum shear stress.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(C=(-80-30)/2=\) <strong>−55 MPa</strong>, \(A=(-80+30)/2=\) <strong>−25 MPa</strong>, \(R=\sqrt{25^2+15^2}=\sqrt{850}=\) <strong>29.2 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>
          <div class="math-block">\[ \sigma_1=-55+29.2=\mathbf{-25.9\ MPa},\qquad \sigma_2=-55-29.2=\mathbf{-84.2\ MPa} \]</div>
          (σ1 is the algebraically largest — here the <em>least</em> compressive.)</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Principal plane:
          <div class="math-block">\[ \theta_p=\tfrac12\operatorname{atan2}(30,-50)=\tfrac12(149.0^\circ)=\mathbf{74.5^\circ} \]</div>
          The atan2 is essential: a plain arctan(30/−50) would give the wrong quadrant (σ2's plane).</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>τin-plane,max = R = <strong>29.2 MPa</strong>. The three principals are −25.9, −84.2 and 0. Hence
          <div class="math-block">\[ \tau_{\text{abs}}=\frac{0-(-84.2)}{2}=\mathbf{42.1\ MPa} \]</div>
          acting out of plane, on planes containing the σ1 direction and at 45° to z.</div></div>
        <div class="answer"><span class="al">Answer</span> σ1 = <b>−25.9 MPa</b> at 74.5°, σ2 = <b>−84.2 MPa</b>; τin-plane,max = <b>29.2 MPa</b>; τabsolute = <b>42.1 MPa</b>.
          <div class="interpret">Check: −25.9 − 84.2 = −110 = −80 − 30 ✓. Both principals are compressive, so the largest principal gap is between 0 (out of plane) and σ2. This is the state inside a compressed strut or a confined concrete core — Tresca yielding is governed by the out-of-plane shear.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 1</span><span class="pt">Shaft surface element — bending plus torsion</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Shaft</span><span class="v">Solid, d = 60 mm</span></div>
      <div><span class="k">Bending moment</span><span class="v">M = 2.5 kN·m</span></div>
      <div><span class="k">Torque</span><span class="v">T = 1.8 kN·m</span></div>
    </div>
    <p><strong>Required:</strong> the surface principal stresses, their planes, and the maximum shear stresses. State whether the in-plane or absolute maximum governs Tresca.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Surface bending stress and torsional shear stress:
          <div class="math-block">\[ \sigma=\frac{32M}{\pi d^3}=\frac{32(2500)}{\pi(0.060)^3}\approx\mathbf{117.9\ MPa},\qquad \tau=\frac{16T}{\pi d^3}=\frac{16(1800)}{\pi(0.060)^3}\approx\mathbf{42.4\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Element: σx = 117.9, σy = 0, τxy = 42.4. Centre \(C=117.9/2=\) <strong>58.9 MPa</strong>; \(R=\sqrt{58.9^2+42.4^2}=\sqrt{3475+1800}\approx\) <strong>72.6 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Principal stresses:
          <div class="math-block">\[ \sigma_1=58.9+72.6=\mathbf{131.6\ MPa},\qquad \sigma_2=58.9-72.6=\mathbf{-13.7\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Principal plane:
          <div class="math-block">\[ \theta_p=\tfrac12\operatorname{atan2}(2(42.4),117.9)=\tfrac12(35.8^\circ)=\mathbf{17.9^\circ} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>σ1 &gt; 0 &gt; σ2, so τabs = (σ1 − σ2)/2 = 72.6 MPa = τin-plane,max = R. The in-plane maximum governs Tresca here.</div></div>
        <div class="answer"><span class="al">Answer</span> σ1 = <b>131.6 MPa</b> at 17.9°, σ2 = <b>−13.7 MPa</b>; τmax = <b>72.6 MPa</b> (in-plane = absolute).
          <div class="interpret">Check: 131.6 − 13.7 = 117.9 = σx + 0 ✓. Pure torsion alone would give principals ±42.4 MPa at 45°; adding bending rotates σ1 toward the shaft axis (17.9°) and raises it to 131.6 MPa. A brittle shaft material would be expected to crack on the σ1 plane — a shallow helix at 17.9° to the axis, not the pure-torsion 45°.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 2</span><span class="pt">Stresses measured on two perpendicular planes</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Plane A (x)</span><span class="v">σx = 60 MPa, τxy = 20 MPa</span></div>
      <div><span class="k">Plane B (y)</span><span class="v">σy = −10 MPa</span></div>
    </div>
    <p><strong>Required:</strong> the principal stresses and planes, and the maximum in-plane shear stress. (τyx = τxy by element equilibrium.)</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>The element is σx = 60, σy = −10, τxy = 20 MPa. Centre \(C=(60-10)/2=\) <strong>25 MPa</strong>, \(A=(60+10)/2=\) <strong>35 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>\(R=\sqrt{35^2+20^2}=\sqrt{1225+400}=\sqrt{1625}=\) <strong>40.3 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>
          <div class="math-block">\[ \sigma_1=25+40.3=\mathbf{65.3\ MPa},\qquad \sigma_2=25-40.3=\mathbf{-15.3\ MPa} \]</div>
          <div class="math-block">\[ \theta_p=\tfrac12\operatorname{atan2}(40,70)=\mathbf{14.9^\circ},\qquad \tau_{\text{in-plane,max}}=\mathbf{40.3\ MPa} \]</div></div></div>
        <div class="answer"><span class="al">Answer</span> σ1 = <b>65.3 MPa</b> at 14.9°, σ2 = <b>−15.3 MPa</b>; τin-plane,max = <b>40.3 MPa</b>.
          <div class="interpret">Check: 65.3 − 15.3 = 50 = 60 − 10 ✓. Two perpendicular-plane measurements fully determine the element: σy comes from the invariant once σx is known on both planes, and τyx = τxy supplies the shear on the second plane. This is exactly how a 0°/90° strain-gauge pair plus a 45° gauge recovers the principal stresses in practice.</div>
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
  sub: "Where principal stresses decide fracture, yielding, crack direction and shaft size.",
  html: String.raw`
<p>Principal stresses are not an examination abstraction. They are the quantities in every failure criterion, every crack-pattern diagnosis and every shaft design.</p>

<h3>1. Diagonal tension cracks in RC beams</h3>
<p>At mid-depth of a beam the element carries almost pure shear VQ/(Ib). Its tensile principal stress acts at 45°, and concrete cracks perpendicular to it — the diagonal cracks near the supports of under-reinforced beams. Stirrups and bent-up bars are placed across those cracks to carry the principal tension. Module 06 quantifies the shear; this module explains the crack direction.</p>

<h3>2. Shafts under bending and torsion</h3>
<p>The surface element σ = 32M/(πd³), τ = 16T/(πd³) gives σ1, σ2 = σ/2 ± √((σ/2)² + τ²). Ductile shaft design (Tresca: τabs = R; von Mises: equivalent stress from σ1, σ2) sizes d from those values. Pumps, conveyors and water-treatment mixers all use this calculation.</p>

<h3>3. Pressure pipes and vessels</h3>
<p>A thin cylinder has hoop stress pd/2t and longitudinal stress pd/4t with no shear: the faces are already principal planes. The Tresca check uses τabs = (σhoop − 0)/2 when both are tensile — the out-of-plane maximum again. Thick walls (Module 10) add radial stress as a genuine third principal stress.</p>

<h3>4. Torsional fracture of brittle shafts</h3>
<p>Pure torsion gives σ1 = +τ at 45°. Cast iron and chalk therefore fail along a 45° helix, while mild steel (ductile, shear-governed) fails on the transverse plane. The fracture surface is a principal-stress diagram you can hold in your hand.</p>

<h3>5. Soil failure planes and earth pressure</h3>
<p>Mohr's circle for a soil element, drawn tangent to the Coulomb envelope (τ = c + σ tan φ), gives the failure plane angle (45° + φ/2) and the active/passive pressure coefficients. Rankine earth pressure theory is Mohr's circle with the envelope touching.</p>

<h3>6. Prestressed concrete — the principal tension check</h3>
<p>At the ends of a prestressed beam, the inclined tendon raises the shear while the precompression σcp suppresses the principal tension: σ1 = −σcp/2 + √((σcp/2)² + τ²) must stay below the concrete tensile strength (often zero, for uncracked sections). The permissible shear is set by keeping σ1 = 0, which is a Mohr tangency condition.</p>

<h3>7. Strain-gauge rosettes and photoelasticity</h3>
<p>A rectangular 0°/45°/90° rosette measures three normal strains and returns the full element; transformation (strain version) gives ε1, ε2 and θp, and Hooke's law gives σ1, σ2. Photoelastic fringes draw Mohr-circle-like isoclinics directly. Both are laboratory faces of this module.</p>

<h3>8. Welds, bolts and gussets</h3>
<p>In eccentrically loaded bolt groups and weld throats, the local element combines direct tension/shear with torsional shear. Checking the largest principal stress (or von Mises equivalent) against the weld strength uses exactly the C ± R algebra of this module.</p>

<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">The design habit for this module</b>
    <p>State the convention, compute C and A, then R, then θp with atan2. Check σ1 + σ2 = σx + σy. Then decide in-plane vs absolute maximum shear from the signs of σ1, σ2. Five habits, every question.</p>
  </div>
</div>
`
},

{
  id: "formulas",
  title: "Important Formulas & Shortcuts",
  sub: "Transformation, principals, Mohr geometry and combined loading on one revision sheet.",
  html: String.raw`
<h3>Stress transformation</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Formula</th><th>Conditions / notes</th></tr></thead>
  <tbody>
    <tr><td>σx′ (plane at θ)</td><td class="num">σx′ = C + A cos2θ + τxy sin2θ</td><td>C = (σx+σy)/2, A = (σx−σy)/2; θ CCW from x</td></tr>
    <tr><td>σy′ (perpendicular)</td><td class="num">σy′ = C − A cos2θ − τxy sin2θ</td><td>σx′ + σy′ = 2C (invariant)</td></tr>
    <tr><td>τx′y′</td><td class="num">τx′y′ = −A sin2θ + τxy cos2θ</td><td>Sign follows the convention of Figure 1</td></tr>
    <tr><td>Invariant</td><td class="num">σx + σy = σ1 + σ2 = 2C</td><td>Check every answer with this sum</td></tr>
  </tbody>
</table>
</div>

<h3>Principal and extreme stresses</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Formula</th><th>Conditions / notes</th></tr></thead>
  <tbody>
    <tr><td>Principal direction</td><td class="num">tan 2θp = 2τxy/(σx − σy)</td><td>Use atan2 for the σ1 quadrant</td></tr>
    <tr><td>Principal stresses</td><td class="num">σ1,2 = C ± R</td><td>R = √[((σx−σy)/2)² + τxy²]; τ = 0 there</td></tr>
    <tr><td>τin-plane,max</td><td class="num">±R at θp ± 45°, σ = C</td><td>Top/bottom of Mohr's circle</td></tr>
    <tr><td>τabsolute</td><td class="num">½(largest − smallest of σ1, σ2, 0)</td><td>Out-of-plane when σ1, σ2 share a sign</td></tr>
    <tr><td>Pure shear τ</td><td class="num">σ1 = +τ, σ2 = −τ at ±45°</td><td>Shaft surface in pure torsion</td></tr>
    <tr><td>Uniaxial σ</td><td class="num">σ1 = σ, τmax = σ/2 at ±45°</td><td>45° shear planes</td></tr>
  </tbody>
</table>
</div>

<h3>Mohr's circle and combined loading</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Item</th><th>Result</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Centre C</td><td class="num">(σx + σy)/2</td><td>Midpoint of diameter XY</td></tr>
    <tr><td>Radius R</td><td class="num">√[((σx−σy)/2)² + τxy²]</td><td>Diameter σ1 − σ2 = 2R</td></tr>
    <tr><td>Rotation rule</td><td class="num">θ on element = 2θ on circle</td><td>Clockwise for +θ on the τ-up plot (sense reverses with τ-up)</td></tr>
    <tr><td>Shaft surface σ, τ</td><td class="num">σ = 32M/(πd³), τ = 16T/(πd³)</td><td>Solid shaft, surface element</td></tr>
    <tr><td>Shaft principals</td><td class="num">σ1,2 = σ/2 ± √((σ/2)² + τ²)</td><td>tan 2θp = 2τ/σ</td></tr>
  </tbody>
</table>
</div>

<h3>Shortcuts and sanity checks</h3>
<ul>
  <li><strong>C–A–R order:</strong> compute C, A, R before any angle. σ1 = C + R needs no trigonometry.</li>
  <li><strong>Invariant check:</strong> σ1 + σ2 = σx + σy. Five seconds, catches most slips.</li>
  <li><strong>Signs first:</strong> if σ1, σ2 have opposite signs, τabs = R; if the same sign, compare σ1/2 and |σ2|/2.</li>
  <li><strong>Pure shear:</strong> principals ±τ at 45° — no calculation needed.</li>
  <li><strong>θp from atan2:</strong> \(\theta_p=\tfrac12\operatorname{atan2}(2\tau_{xy},\sigma_x-\sigma_y)\); plain arctan can return the σ2 plane.</li>
  <li><strong>Mohr check:</strong> X(σx, τxy) and Y(σy, −τxy) must be diametrically opposite; if your plotted points are not, the centre is wrong.</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">One circle, three answers</b>
    <p>From a single Mohr circle you read σ1, σ2, τin-plane,max and σ(θ), τ(θ) for any θ. Draw it first (even roughly), then compute the final numbers with C ± R.</p>
  </div>
</div>
`
},

{
  id: "mistakes",
  title: "Common Mistakes",
  sub: "Sign, quadrant and maximum-shear errors — and the checks that catch them.",
  html: String.raw`
<p>Principal-stress questions are highly patterned, and so are their errors. Each item states the mistake, why it happens, and the correction.</p>

<h3>1. Wrong quadrant for θp (getting σ2's plane)</h3>
<p><strong>Wrong:</strong> using plain arctan(2τxy/(σx−σy)) when σx − σy &lt; 0: the result points to σ2, not σ1. <strong>Right:</strong> use θp = ½·atan2(2τxy, σx−σy), or verify by substituting θp into (3) — it must return C + R.</p>

<h3>2. Reporting in-plane shear when absolute shear governs</h3>
<p>If σ1 and σ2 have the same sign, τabs (out of plane) exceeds R. <strong>Right:</strong> list all three principals {σ1, σ2, 0} and take half the largest gap before answering any "maximum shear" question.</p>

<h3>3. Forgetting the double angle on Mohr's circle</h3>
<p>θ on the element is 2θ on the circle. Rotating CX by θ instead of 2θ gives stresses for the wrong plane. <strong>Right:</strong> always rotate by 2θ, and halve the circle angle to get θp.</p>

<h3>4. Sign of τxy mishandled</h3>
<p>τxy negative (as drawn in many problems) gives clockwise θp when σx &gt; σy. Dropping the minus sign flips the plane. <strong>Right:</strong> carry the sign through atan2 and through equations (3)–(5) unchanged.</p>

<h3>5. Plotting Y at (σy, τxy) instead of (σy, −τxy)</h3>
<p>On the τ-up Mohr circle (this module), Y is the mirror of X in shear sign, so XY is a diameter through C. Plotting both with +τxy breaks the circle. Note: books using τ-down plot Y differently but consistently — never mix the two conventions in one diagram.</p>

<h3>6. Assuming σ1 is on the x-face</h3>
<p>σ1 equals σx only when τxy = 0 and σx ≥ σy. In general σ1 = C + R ≥ max(σx, σy), attained at θp. <strong>Right:</strong> never equate "largest stress given" with σ1 without computing R.</p>

<h3>7. Confusing τmax planes with principal planes</h3>
<p>Maximum shear acts at θp ± 45°, where σ = C — not at θp. On principal planes τ = 0 by definition. <strong>Right:</strong> if your "maximum shear" plane shows σ = σ1, the angle is wrong by 45°.</p>

<h3>8. Skipping the invariant check</h3>
<p>σ1 + σ2 must equal σx + σy. A mismatch means an arithmetic or sign error upstream. This five-second check catches the majority of numerical slips.</p>

<h3>9. Units and stress magnitudes mixed</h3>
<p>σ from bending (M/W) and τ from torsion (T/Wp) must both be in the same unit (MPa) before combining. W for a solid shaft uses d³ — a 10× diameter slip changes stresses by 1000×.</p>

<h3>10. Pure shear read as "no normal stress anywhere"</h3>
<p>Pure shear on x/y faces has principals ±τ on planes at 45°. "No normal stress" is true only of the original faces. Brittle torsion fracture at 45° is direct proof.</p>

<h3>11. Hydrostatic case mishandled</h3>
<p>When σx = σy and τxy = 0, R = 0: θp is undefined (every plane is principal) and τin-plane = 0, but τabs = σ/2. Reporting "θp = 0" or "no shear" without the absolute qualifier is incomplete.</p>

<h3>12. Drawing the circle but reading the wrong point</h3>
<p>Point P(θ) must be reached by rotating CX through 2θ in the sense fixed by your plotted convention (clockwise for +θ on the τ-up plot of this module). Reading the diametrically opposite point gives σy′, not σx′. Label X, Y and P on the sketch before reading values.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">A five-second self-check</b>
    <p>(1) C and A written? (2) R = √(A² + τ²)? (3) σ1 + σ2 = σx + σy? (4) atan2 quadrant giving σ1? (5) Sign rule applied for absolute shear? Five questions catch almost every error in this topic.</p>
  </div>
</div>
`
}
);
