/* ============================================================
   TOPIC som-07 — Part 2: sections 6–10
   Bridge to springs and shafts, nine solved problems,
   applications, formula summary and common mistakes.
   ============================================================ */

window.SOM07.sections.push(
{
  id: "gateway",
  title: "Where This Leads — Springs, Shafts and Warping",
  sub: "Torsion stiffness GJ sizes drive shafts today and spring rates tomorrow.",
  html: String.raw`
<p>The torsion equation T/J = τ/r = Gθ/L is a complete theory for prismatic circular shafts. It feeds four larger subjects:</p>

<h3>1. Helical springs — the next module</h3>
<p>A close-coiled helical spring is a torsion bar in disguise: the wire twists almost pure-torically, and the spring rate k = Gd⁴/(8D³n) is θ = TL/(GJ) with L unrolled to the helix length πDn. Every spring formula in Module 08 is this module's equation with curved geometry.</p>

<h3>2. Combined bending + torsion — full circle to Topic 04</h3>
<p>Real shafts bend and twist together. The surface element (σ = 32M/(πd³), τ = 16T/(πd³)) returns to principal stresses σ1,2 = σ/2 ± √((σ/2)² + τ²), checked against Tresca/von Mises. Competitive 2 of this module designs such a shaft — the capstone joining Modules 03–07.</p>

<h3>3. Non-circular torsion and warping — Part B</h3>
<p>Rectangular bars and open sections warp under torque: sections do not remain plane, τmax exceeds Tr/J predictions, and torsional constants replace J. Timoshenko's membrane analogy and code torsion constants (J ≈ 0.14bd³ for rectangles) govern there. Circular formulas must never be borrowed for square bars.</p>

<h3>4. Thin-walled tubes and shear flow — Part B</h3>
<p>For closed thin-walled sections, Bredt's formulas (τ = T/(2Am·t), φ = TL/(4GAm²)∮ds/t) generalise this module's torque–twist pair. Box girders and hollow shafts in Part B use them daily.</p>

<h3>5. Buckling and stability</h3>
<p>Long slender shafts under combined torque and axial load, and thin tubes under torsion, buckle torsionally — the stability cousin of the Euler column. The stiffness quantity GJ reappears as the buckling resistance.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Next module</b>
    <p><strong>Module 08 — Springs</strong> unrolls this module's shaft into a helix: closed/open coiled springs, stiffness Gd⁴/(8D³n), Wahl stress correction, and series/parallel combinations. Bring G, J-thinking and the twist formula with you.</p>
  </div>
</div>
`
},

{
  id: "problems",
  title: "Solved Numerical Problems",
  sub: "Nine problems in four tiers — solid/hollow stress and twist, power, shaft sizing (strength + stiffness), compound shafts in series/parallel, equal-weight efficiency and combined loading.",
  html: String.raw`
<p>Work each problem on paper before opening the solution. In every case write T/J = τ/r = Gθ/L, keep θ in radians until the final conversion, and state G used. Units: T in N·mm, lengths in mm, τ in MPa, G in MPa (steel 79 000, aluminium 27 000, copper 40 000).</p>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 1</span><span class="pt">Solid shaft — stress and twist per metre</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Diameter</span><span class="v">d = 50 mm (solid)</span></div>
      <div><span class="k">Torque</span><span class="v">T = 1.0 kN·m</span></div>
      <div><span class="k">Material</span><span class="v">Steel, G = 79 GPa</span></div>
    </div>
    <p><strong>Required:</strong> J, Zp, τmax (and where), and the twist per metre.</p>
    <details class="sol" open>
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(J=\pi d^4/32=\pi(50)^4/32=\) <strong>613 592 mm⁴</strong>; \(Z_p=\pi d^3/16=\) <strong>24 544 mm³</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>\(\tau_{\max}=T/Z_p=1.0\times10^6/24\,544=\) <strong>40.7 MPa</strong> at the surface (r = 25 mm), zero at the centre, linear between.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Twist per metre:
          <div class="math-block">\[ \frac{\theta}{L}=\frac{T}{GJ}=\frac{1.0\times10^6}{79\,000\times613\,592}=2.06\times10^{-5}\ \text{rad/mm}=0.0206\ \text{rad/m}=\mathbf{1.18^\circ/m} \]</div></div></div>
        <div class="answer"><span class="al">Answer</span> J = <b>6.14 × 10⁵ mm⁴</b>, Zp = <b>2.45 × 10⁴ mm³</b>, τmax = <b>40.7 MPa</b> at the surface; twist <b>1.18°/m</b>.
          <div class="interpret">Check by the 16-form: τmax = 16T/(πd³) = 16 × 10⁶/(π × 125 000) = 40.7 MPa ✓. Note how small the twist is — 1.18° per metre at a stress of only 41 MPa. Shafts usually fail serviceability (alignment, gear mesh) on twist long before they fail in stress; Intermediate 1 makes that explicit.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 2</span><span class="pt">Hollow shaft stress — and the same-outer-diameter solid</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Hollow</span><span class="v">D = 100 mm, d = 80 mm</span></div>
      <div><span class="k">Torque</span><span class="v">T = 5.0 kN·m</span></div>
    </div>
    <p><strong>Required:</strong> J and τmax for the hollow shaft; τmax if the same 100 mm bar were solid (same torque).</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(J=\pi(D^4-d^4)/32=\pi(100^4-80^4)/32=\) <strong>5.80 × 10⁶ mm⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>\(\tau_{\max}=T r_{\max}/J=5.0\times10^6(50)/5.80\times10^6=\) <strong>43.1 MPa</strong> at the outer surface. At the bore: τi = τmax·(40/50) = 34.5 MPa.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Solid 100 mm bar: \(\tau_{\max}=16T/(\pi D^3)=16(5.0\times10^6)/(\pi\times10^6)=\) <strong>25.5 MPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> Hollow: J = <b>5.80 × 10⁶ mm⁴</b>, τmax = <b>43.1 MPa</b>. Solid (same outer ⌀): τmax = <b>25.5 MPa</b>.
          <div class="interpret">At equal <em>outer diameter</em> the hollow shaft is stressed higher (less material to share the torque) — but it weighs only 36% as much (area ratio (100²−80²)/100²). The fair comparison is equal weight (Competitive 1), where the hollow shaft wins by 2.73× at k = 0.8. Confusing these two comparisons is the standard trap.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 3</span><span class="pt">Power transmitted by a shaft</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Speed</span><span class="v">N = 1440 rpm</span></div>
      <div><span class="k">Torque</span><span class="v">T = 2.0 kN·m</span></div>
    </div>
    <p><strong>Required:</strong> the power transmitted.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Angular velocity: \(\omega=2\pi N/60=2\pi(1440)/60=\) <strong>150.8 rad/s</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>
          <div class="math-block">\[ P=T\omega=2000\times150.8=\mathbf{301.6\ kW} \]</div>
          (equivalently \(P=2\pi NT/60\)).</div></div>
        <div class="answer"><span class="al">Answer</span> P = <b>302 kW</b> (≈ 405 hp) at 1440 rpm under 2.0 kN·m.
          <div class="interpret">Inverted, this is the design entry point: a 300 kW motor at 1440 rpm delivers T = 60P/(2πN) ≈ 1.99 kN·m to its shaft. Every shaft sizing begins by converting power + speed into torque — diameter comes second, twist third.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 1</span><span class="pt">Shaft sizing — strength first, then twist check</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Torque</span><span class="v">T = 3.0 kN·m</span></div>
      <div><span class="k">τallow</span><span class="v">60 MPa</span></div>
      <div><span class="k">Length</span><span class="v">L = 2.0 m, steel G = 79 GPa</span></div>
    </div>
    <p><strong>Required:</strong> the required solid diameter; adopt the next whole mm and verify stress and total twist.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Strength sizing:
          <div class="math-block">\[ d^3=\frac{16T}{\pi\tau_{\text{allow}}}=\frac{16(3.0\times10^6)}{\pi(60)}=254\,648\ \text{mm}^3\quad\Longrightarrow\quad d=\mathbf{63.4\ mm} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Adopt <strong>d = 64 mm</strong>: \(\tau_{\max}=16T/(\pi d^3)=48\times10^6/(\pi\times262\,144)=\) <strong>58.3 MPa ≤ 60 ✓</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Twist check: \(J=\pi(64)^4/32=1.65\times10^6\) mm⁴;
          <div class="math-block">\[ \theta=\frac{TL}{GJ}=\frac{3.0\times10^6\times2000}{79\,000\times1.65\times10^6}=0.0460\ \text{rad}=\mathbf{2.64^\circ} \]</div>
          over 2 m, i.e. 1.32°/m. If the drive allows only 1°/m, the diameter must grow for stiffness despite passing strength.</div></div>
        <div class="answer"><span class="al">Answer</span> dreq = <b>63.4 mm</b>; adopt <b>64 mm</b> (τ = 58.3 MPa ✓); twist <b>2.64° over 2 m</b> (1.32°/m).
          <div class="interpret">Strength gave 63.4 mm in one line — but the twist check is where real shaft design lives. A gearbox or coupling alignment limit of 1°/m would force d ≈ 70 mm even though stress was already satisfied. Always run both checks, in that order.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 2</span><span class="pt">Hollow redesign at ratio k = 0.8</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Torque</span><span class="v">T = 4.0 kN·m</span></div>
      <div><span class="k">τallow</span><span class="v">50 MPa</span></div>
      <div><span class="k">Hollow ratio</span><span class="v">k = Di/Do = 0.8</span></div>
    </div>
    <p><strong>Required:</strong> solid diameter for comparison; hollow Do and Di; weight saving.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Solid: \(d=\sqrt[3]{16T/(\pi\tau)}=\sqrt[3]{64\times10^6/(157.1)}=\) <strong>74.1 mm</strong>; area \(A_s=\pi(74.1)^2/4=\) <strong>4316 mm²</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Hollow with \(d_i=kD_o\): \(\tau=16TD_o/(\pi(D_o^4-d_i^4))\) gives \(D_o^3=16T/(\pi\tau(1-k^4))\) with \(1-k^4=0.5904\):
          <div class="math-block">\[ D_o=\sqrt[3]{\frac{64\times10^6}{\pi(50)(0.5904)}}=\mathbf{88.4\ mm},\qquad d_i=0.8(88.4)=\mathbf{70.7\ mm} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Area: \(A_h=\pi(88.4^2-70.7^2)/4=\) <strong>2208 mm²</strong>. Ratio \(A_h/A_s=2208/4316=\) <strong>0.512</strong> — a 49% weight saving at equal torque capacity and allowable stress.</div></div>
        <div class="answer"><span class="al">Answer</span> Solid ⌀<b>74.1 mm</b> (4316 mm²); hollow <b>88.4 / 70.7 mm</b> (2208 mm²) — <b>49% lighter</b> at equal strength.
          <div class="interpret">The hollow shaft is <em>bigger</em> outside (88 mm vs 74 mm) yet half the weight, because its material sits at large r where both J and Zp per unit area are greatest. This is why drive and propeller shafts are tubes, and why Competitive 1's equal-weight factor (2.73×) is the fair fight.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 1</span><span class="pt">Bonded composite shaft in parallel (steel core + aluminium sleeve)</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Steel core</span><span class="v">⌀40 mm, G = 79 GPa</span></div>
      <div><span class="k">Aluminium sleeve</span><span class="v">60/40 mm, G = 27 GPa</span></div>
      <div><span class="k">Length / torque</span><span class="v">L = 1.5 m, T = 3.0 kN·m (bonded, same twist)</span></div>
    </div>
    <p><strong>Required:</strong> the common twist and the stress in each material, with torque shares.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(J_s=\pi(40)^4/32=\) <strong>251 327 mm⁴</strong>; \(J_{al}=\pi(60^4-40^4)/32=\) <strong>1 021 018 mm⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Parallel: \(\sum GJ=79\,000(251\,327)+27\,000(1\,021\,018)=4.74\times10^{10}\) N·mm². Common twist:
          <div class="math-block">\[ \theta=\frac{TL}{\sum GJ}=\frac{3.0\times10^6\times1500}{4.74\times10^{10}}=0.0949\ \text{rad}=\mathbf{5.44^\circ} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Stresses at each outer surface (τ = Grθ/L): steel \((r=20)\): \(79\,000(20)(0.0949)/1500=\) <strong>99.9 MPa</strong>; aluminium \((r=30)\): \(27\,000(30)(0.0949)/1500=\) <strong>51.2 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Torque shares Tᵢ = GᵢJᵢθ/L: steel <strong>1256 kN·mm</strong>, aluminium <strong>1744 kN·mm</strong>; sum 3000 kN·mm = 3.0 kN·m ✓.</div></div>
        <div class="answer"><span class="al">Answer</span> θ = <b>5.44°</b>; steel <b>99.9 MPa</b> carrying <b>1.26 kN·m</b>; aluminium <b>51.2 MPa</b> carrying <b>1.74 kN·m</b>.
          <div class="interpret">The aluminium sleeve, though softer (G only 27 GPa), carries more torque because its J is 4× the core's — at larger radius every bit of area counts quadruple-rule (r² in J, r in the moment arm). Parallel compound design is a GJ contest; series (next problem) is a twist-accumulation contest.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 2</span><span class="pt">Compound shaft in series (steel + copper segments)</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Steel segment</span><span class="v">⌀40 mm, L = 1.0 m, G = 79 GPa</span></div>
      <div><span class="k">Copper segment</span><span class="v">⌀50 mm, L = 2.0 m, G = 40 GPa</span></div>
      <div><span class="k">Torque</span><span class="v">T = 1.5 kN·m (same through both)</span></div>
    </div>
    <p><strong>Required:</strong> twist of each segment and total; τmax in each material.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(J_s=251\,327\) mm⁴, \(J_{cu}=\pi(50)^4/32=\) <strong>613 592 mm⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Series twists add:
          <div class="math-block">\[ \theta_s=\frac{TL}{GJ}=\frac{1.5\times10^6(1000)}{79\,000(251\,327)}=0.0756\ \text{rad}=4.33^\circ,\qquad \theta_{cu}=\frac{1.5\times10^6(2000)}{40\,000(613\,592)}=0.1222\ \text{rad}=7.00^\circ \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Total twist \(\theta=0.1978\) rad = <strong>11.3°</strong>. Stresses: steel \(\tau=16T/(\pi d^3)=\) <strong>119 MPa</strong>; copper \(\tau=16T/(\pi(50)^3)=\) <strong>61.1 MPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> θsteel = <b>4.33°</b>, θcopper = <b>7.00°</b>, total <b>11.3°</b>; τmax steel <b>119 MPa</b>, copper <b>61.1 MPa</b>.
          <div class="interpret">Same torque, different twists: the softer, longer copper segment twists more despite its larger J. Series design is governed segment-by-segment (the smallest GJ segment dominates the total), the mirror image of the parallel case where the largest GJ dominates the share.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 1</span><span class="pt">Equal-weight hollow vs solid — the 2.73× theorem</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Basis</span><span class="v">Same material, same cross-sectional area (weight/metre), hollow ratio k = Di/Do = 0.8</span></div>
    </div>
    <p><strong>Required:</strong> the ratio of torque capacities at equal τmax (equal-weight hollow ÷ solid), derived and evaluated.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Equal areas: \(\pi d_s^2/4=\pi(D_o^2-D_i^2)/4\Rightarrow d_s^2=D_o^2(1-k^2)\). With k = 0.8: \(d_s=D_o\sqrt{0.36}=0.6\,D_o\).</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Torque capacities at the same τmax (T = τallow·Zp):
          <div class="math-block">\[ \frac{T_h}{T_s}=\frac{Z_{p,h}}{Z_{p,s}}=\frac{\pi(D_o^4-D_i^4)/(16D_o)}{\pi d_s^3/16}=\frac{1-k^4}{(1-k^2)^{3/2}} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>At k = 0.8: \(1-k^4=0.5904\), \((1-k^2)^{3/2}=0.36^{1.5}=0.216\). Ratio \(=0.5904/0.216=\) <strong>2.73</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> At equal weight and allowable stress, the k = 0.8 hollow shaft carries <b>2.73×</b> the torque of the solid shaft (1.55× at k = 0.6).
          <div class="interpret">This is the quantitative reason hollow shafts dominate drives and propeller shafts: the core it removes was stressed below 60% of τmax anyway, while the enlarged outer diameter multiplies Zp. The limit is local buckling of thin walls (D/t caps in codes), not material strength.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 2</span><span class="pt">Combined bending + torsion shaft design (principal-stress limit)</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Bending moment</span><span class="v">M = 4.0 kN·m</span></div>
      <div><span class="k">Torque</span><span class="v">T = 3.0 kN·m</span></div>
      <div><span class="k">Limit</span><span class="v">σ1 ≤ 160 MPa at the surface</span></div>
    </div>
    <p><strong>Required:</strong> the required solid diameter; adopt the next size and report all surface stresses.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Surface element: \(\sigma=32M/(\pi d^3)\), \(\tau=16T/(\pi d^3)\), so \(\sigma_1=\sigma/2+\sqrt{(\sigma/2)^2+\tau^2}\le160\).</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Solving \(\sigma_1(d)=160\) MPa gives \(d=\) <strong>65.9 mm</strong>. Adopt <strong>d = 70 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>At 70 mm: \(\sigma=32(4.0\times10^6)/(\pi70^3)=\) <strong>118.8 MPa</strong>; \(\tau=16(3.0\times10^6)/(\pi70^3)=\) <strong>44.5 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Principals: \(\sigma_{1,2}=59.4\pm\sqrt{59.4^2+44.5^2}=59.4\pm74.2\), i.e. \(\sigma_1=\) <strong>133.6 MPa ≤ 160 ✓</strong>, \(\sigma_2=\) <strong>−14.8 MPa</strong> at ½·atan2(89, 118.8) ≈ 18.4°.</div></div>
        <div class="answer"><span class="al">Answer</span> dreq = <b>65.9 mm</b>; adopt <b>70 mm</b>: σ = <b>118.8 MPa</b>, τ = <b>44.5 MPa</b>, σ1 = <b>133.6 MPa</b>, σ2 = <b>−14.8 MPa</b>.
          <div class="interpret">Neither bending alone (118.8 MPa) nor torsion alone (44.5 MPa) tells the story — the principal stress (133.6 MPa) exceeds both, which is why combined-loading checks exist. Twist and deflection checks (Modules 05/09 methods) would follow for a complete design; the stress limit governs this statement of the problem.</div>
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
  sub: "Pump shafts, propeller tubes, gate stems, augers — torque is a waterworks load case.",
  html: String.raw`
<p>Torsion sizes every rotating shaft in a treatment plant and on site. The decision each calculation controls is noted with each example.</p>

<h3>1. Pump and motor shafts</h3>
<p>Motor torque T = 60P/(2πN) sizes the shaft by τallow = 16T/(πd³), then the twist check (typically ≤ 0.25°/m near couplings) often adds a size. Hollow shafts serve large pumps where weight and inertia matter.</p>

<h3>2. Propeller and drive shafts</h3>
<p>Long marine/industrial drive shafts are hollow tubes: Competitive 1's 2.73× equal-weight advantage (k = 0.8) is the textbook justification, capped by D/t buckling limits and coupling design (flanged hollow ends).</p>

<h3>3. Sluice-gate stems and hoists</h3>
<p>Rising-stem gate spindles transmit lifting torque from the handwheel/actuator to the gate. Twist accumulates over the stem length (θ = TL/GJ), affecting backlash and opening indication — stiffness, not strength, usually governs the stem diameter.</p>

<h3>4. Screw conveyors and augers</h3>
<p>Auger shafts carry process torque along their length with fluctuating load; design torque uses a service factor on running torque, then τ and twist checks as in Intermediate 1.</p>

<h3>5. Crane hoist drums and slew drives</h3>
<p>Hoist rope torque bends and twists the drum shaft simultaneously — Competitive 2's combined principal check with fatigue detailing at keyways (stress concentration on top of the nominal τ).</p>

<h3>6. Torque wrenches and calibration</h3>
<p>Proving rings and torsion test machines measure torque through calibrated twist (θ = TL/GJ) — the formula run backwards as an instrument; material shear-modulus tests use the same inversion.</p>

<h3>7. Drill strings and auger piles</h3>
<p>Rotary bored-pile tooling transmits crowd + torque down hollow kelly bars; hollow sections win on weight/stiffness, and twist accumulates with depth — encountered as tool-face lag in directional drilling.</p>

<h3>8. Brittle-fracture forensics</h3>
<p>A 45° helical fracture surface on a shaft is the signature of torsional overload in a brittle material (pure shear ⇒ σ1 at 45°, Topic 04), while a flat transverse break indicates bending fatigue initiating at the surface. Fracture angle reads the load case.</p>

<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">The design habit for this module</b>
    <p>Power → torque → diameter from τallow → twist check → (if M also acts) principal check. Series or parallel? Same torque adds twists; same twist adds torques. Radians until the very end.</p>
  </div>
</div>
`
},

{
  id: "formulas",
  title: "Important Formulas & Shortcuts",
  sub: "Torsion equation, polar moduli, power, design sizes, compound shafts and efficiencies.",
  html: String.raw`
<h3>Core torsion relations</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Formula</th><th>Conditions / notes</th></tr></thead>
  <tbody>
    <tr><td>Torsion equation</td><td class="num">T/J = τ/r = Gθ/L</td><td>Circular section, elastic; τ linear in r, 0 at centre</td></tr>
    <tr><td>Maximum shear stress</td><td class="num">τmax = T/Zp, Zp = J/rmax</td><td>Solid Zp = πd³/16 → τmax = 16T/(πd³)</td></tr>
    <tr><td>Angle of twist</td><td class="num">θ = TL/(GJ) (rad)</td><td>Angle per unit length φ = T/(GJ)</td></tr>
    <tr><td>Shear strain</td><td class="num">γ = rθ/L</td><td>At radius r; τ = Gγ</td></tr>
    <tr><td>Polar moment (solid / hollow)</td><td class="num">J = πd⁴/32 · π(D⁴−d⁴)/32</td><td>k = d/D for hollow</td></tr>
  </tbody>
</table>
</div>

<h3>Power, design and compound shafts</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Item</th><th>Formula</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Power</td><td class="num">P = 2πNT/60</td><td>T = 60P/(2πN); P in W, N rpm</td></tr>
    <tr><td>Solid design diameter</td><td class="num">d³ = 16T/(π·τallow)</td><td>Then twist check θ = TL/(GJ)</td></tr>
    <tr><td>Hollow design (ratio k)</td><td class="num">D³ = 16T/(π·τallow·(1−k⁴))</td><td>Di = kD; check D/t buckling limits</td></tr>
    <tr><td>Equal-weight hollow advantage</td><td class="num">(1−k⁴)/(1−k²)^{3/2}</td><td>2.73× at k = 0.8; 1.55× at k = 0.6</td></tr>
    <tr><td>Series compound</td><td class="num">θ = Σ TiLi/(GiJi)</td><td>Same torque; twists add</td></tr>
    <tr><td>Parallel compound</td><td class="num">T = (ΣGiJi)·θ/L</td><td>Same twist; torques add by GJ share</td></tr>
    <tr><td>Combined shaft surface</td><td class="num">σ=32M/(πd³), τ=16T/(πd³)</td><td>Principals per Topic 04: σ/2 ± √((σ/2)²+τ²)</td></tr>
  </tbody>
</table>
</div>

<h3>Shortcuts and sanity checks</h3>
<ul>
  <li><strong>16 vs 32:</strong> torsion solid τmax = 16T/(πd³); bending solid σmax = 32M/(πd³). Say the pair aloud before substituting.</li>
  <li><strong>Twist scaling:</strong> θ ∝ T·L/(G·d⁴) — doubling diameter cuts twist 16× (stiffness is fourth-power greedy).</li>
  <li><strong>Surface only:</strong> τmax is always at rmax (surface). Centre stress is zero — a non-zero centre answer signals error.</li>
  <li><strong>Radians:</strong> convert only the final θ; degrees mid-calculation corrupt γ and θ by 57×.</li>
  <li><strong>k hygiene:</strong> in hollow formulas k = Di/Do (diameter ratio). (1−k⁴) uses fourth powers — small k changes matter.</li>
  <li><strong>G values:</strong> steel 79 GPa, aluminium 27 GPa, copper 40 GPa. State the value used.</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Strength sizes it, stiffness verifies it</b>
    <p>Diameter from τallow is step one; θ = TL/(GJ) against the project limit is step two and frequently governs. A shaft that passes stress but twists 3°/m will destroy bearings and gears in service.</p>
  </div>
</div>
`
},

{
  id: "mistakes",
  title: "Common Mistakes",
  sub: "16-vs-32 swaps, degree/radian slips, equal-outer vs equal-weight confusion, series/parallel mix-ups.",
  html: String.raw`
<p>Torsion errors cluster around factors, units and comparison bases. Each item states the error and the correction.</p>

<h3>1. The 16/32 swap</h3>
<p><strong>Wrong:</strong> τmax = 32T/(πd³) for torsion (that is bending's σmax). <strong>Right:</strong> Zp = πd³/16, so τmax = 16T/(πd³). Check dimensions via Zp = J/rmax = (πd⁴/32)/(d/2) = πd³/16 when unsure.</p>

<h3>2. Degrees fed into radian formulas</h3>
<p>θ = TL/(GJ) and γ = rθ/L require radians. <strong>Right:</strong> compute in radians; multiply by 180/π only for the reported answer.</p>

<h3>3. Equal-outer-diameter vs equal-weight hollow comparisons</h3>
<p>At equal outer diameter the hollow shaft has <em>higher</em> τmax (43.1 vs 25.5 MPa in Basic 2). At equal <em>weight</em> it carries 2.73× the torque (Competitive 1). <strong>Right:</strong> state the comparison basis before quoting any ratio.</p>

<h3>4. Series/parallel confusion in compound shafts</h3>
<p>End-to-end segments share <em>torque</em> (twists add). Bonded core+sleeve share <em>twist</em> (torques add by GJ). <strong>Right:</strong> ask "same T or same θ?" before writing equations.</p>

<h3>5. J computed with radius/diameter slips</h3>
<p>J = πd⁴/32 with d the <em>diameter</em>. Feeding radius gives 16× error. For hollow: π(D⁴−d⁴)/32 with both diameters.</p>

<h3>6. τmax placed at the centre</h3>
<p>τ = Tr/J is maximum at the surface (rmax) and zero at the centre. A centre-maximum answer has inverted the distribution (bending habit from Module 05).</p>

<h3>7. Twist checked with the wrong length</h3>
<p>θ = TL/(GJ) uses the length over which torque acts/twist accumulates. For stepped shafts sum segment twists (series); for stepped torque diagrams integrate segment-wise.</p>

<h3>8. Power–torque inversion errors</h3>
<p>T = 60P/(2πN): P must be in watts and N in rpm. Using kW without ×1000, or N in rad/s, corrupts the torque before sizing begins.</p>

<h3>9. Hollow ratio k misapplied</h3>
<p>Efficiency formulas use k = Di/Do inside (1−k⁴) and (1−k²)^{3/2}. Using (1−k) or k² alone understates the hollow advantage drastically.</p>

<h3>10. Non-circular sections with circular formulas</h3>
<p>T/J = τ/r requires circular sections (plane remains plane). Square/rectangular bars warp: τmax and stiffness differ (code torsion constants apply). Never borrow πd⁴/32 for a square bar.</p>

<h3>11. Combined loading checked component-wise only</h3>
<p>Passing σ ≤ σallow and τ ≤ τallow separately does not guarantee σ1 ≤ limit (Competitive 2: 118.8 and 44.5 combine to 133.6 MPa). <strong>Right:</strong> form principals, then check.</p>

<h3>12. Diameter adopted without round-up verification</h3>
<p>dreq = 63.4 mm adopted as 63 mm exceeds τallow. <strong>Right:</strong> always round up to a whole/stocked size and re-verify τ (and θ).</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">A five-second self-check</b>
    <p>(1) T/J = τ/r written? (2) 16 vs 32 correct for torsion? (3) θ in radians? (4) Same-T or same-θ for compounds? (5) Twist limit checked after strength? Five questions catch almost every error here.</p>
  </div>
</div>
`
}
);
