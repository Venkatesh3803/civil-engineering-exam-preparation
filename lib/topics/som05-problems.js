/* ============================================================
   TOPIC som-05 — Part 2: sections 6–10
   Bridge to shear/deflection/plastic design, nine solved
   problems, applications, formula summary, common mistakes.
   ============================================================ */

window.SOM05.sections.push(
{
  id: "gateway",
  title: "Where This Leads — From Stress to Shape and Failure",
  sub: "The flexure formula feeds shear superposition, deflection integration and plastic design.",
  html: String.raw`
<p>σ = My/I closes the statics-to-stress chain of Modules 03–04: the BMD gives M, flexure gives σ. Three major developments grow directly from the derivation:</p>

<h3>1. Deflections — Module 09</h3>
<p>Step 3 of the derivation gave curvature κ = M/(EI). Since κ ≈ y″ for small slopes, EI y″ = M(x) is the elastic-curve equation. Double integration (with Macaulay brackets), moment-area theorems and standard-case tables all start here. The BMD from Module 03, divided by EI, <em>is</em> the deflected shape in embryo.</p>

<h3>2. Shear stress — Module 06 (already published)</h3>
<p>The horizontal-shear derivation differentiates the bending force MQ/I along the beam. Flexure gradient in, shear flow out — Modules 05 and 06 are one continuous argument split at the V = dM/dx seam.</p>

<h3>3. Plastic bending — Part B</h3>
<p>Push σ beyond yield and the stress blocks become rectangular: the <strong>plastic section modulus</strong> Zp = (A/2)(ȳ1 + ȳ2) replaces Z, and Mp = σy·Zp defines a plastic hinge. The elastic Z of this module is the service-load yardstick; Zp/Z (≈1.12 for I-sections, 1.5 for rectangles) is the reserve hidden beyond first yield.</p>

<h3>4. Reinforced-concrete cracked sections</h3>
<p>Advanced Problem 2's transformed cracked section is the working-stress core of RC beam design: find the NA from transformed-area equilibrium, stresses from My/I with steel multiplied by m. Limit-state codes replace the elastic triangle with the IS 456 stress block, but the NA hunt is the same.</p>

<h3>5. Combined axial force and bending</h3>
<p>Eccentric loading (columns, retaining-wall stems) superposes σ = P/A ± My/I with the NA shifted from pure bending. The kern concept (eccentricity limits for zero tension) is flexure plus uniformity — a Part B topic built entirely on Module 05's distribution.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Next modules</b>
    <p><strong>Module 06 — Shear Stress Distribution</strong> (already published) differentiates this module's stress field into τ = VQ/(Ib). <strong>Module 07 — Theory of Torsion</strong> is the rotational twin: T/J = τ/r beside today's M/I = σ/y.</p>
  </div>
</div>
`
},

{
  id: "problems",
  title: "Solved Numerical Problems",
  sub: "Nine problems in four tiers — rectangular/circular/I flexure, section selection, flitched and RC transformed sections, unsymmetric T — each with the NA located before any stress is computed.",
  html: String.raw`
<p>Work each problem on paper before opening the solution. In every case: mark the NA (centroid) on the section first, compute I about it, then σ = My/I. Use N·mm for M throughout (1 kN·m = 10⁶ N·mm; 1 MPa = 1 N/mm²).</p>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 1</span><span class="pt">Rectangular beam — extreme fibre and level stress</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Section</span><span class="v">200 × 300 mm</span></div>
      <div><span class="k">Moment</span><span class="v">M = 60 kN·m (sagging)</span></div>
    </div>
    <p><strong>Required:</strong> I, Z, σmax (nature and fibre), and σ at 100 mm from the NA.</p>
    <details class="sol" open>
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Symmetric section: NA at mid-depth (150 mm). \(I=200(300)^3/12=\) <strong>4.50 × 10⁸ mm⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>\(Z=I/y_{\max}=4.50\times10^8/150=\) <strong>3.00 × 10⁶ mm³</strong> (check: bd²/6 = 200 × 300²/6 ✓).</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>\(\sigma_{\max}=M/Z=60\times10^6/3.00\times10^6=\) <strong>20.0 MPa</strong> — compression at the top fibre, tension at the bottom (sagging).</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Linear variation: \(\sigma(100)=\sigma_{\max}(100/150)=\) <strong>13.3 MPa</strong> (tension below the NA, compression above).</div></div>
        <div class="answer"><span class="al">Answer</span> I = <b>4.50 × 10⁸ mm⁴</b>, Z = <b>3.00 × 10⁶ mm³</b>, σmax = <b>20.0 MPa</b> at both extreme fibres; σ = <b>13.3 MPa</b> at 100 mm from the NA; σ = 0 at the NA.
          <div class="interpret">This is the stress companion to Module 03 Basic 1 (60 kN·m at midspan of a 6 m beam): the same moment that gave a triangular BMD gives a triangular stress block peaked at the surfaces. Two-thirds of the depth carries less than two-thirds of the peak stress — the efficiency argument for I-sections in Competitive 1.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 2</span><span class="pt">Solid circular section in bending</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Diameter</span><span class="v">200 mm</span></div>
      <div><span class="k">Moment</span><span class="v">M = 20 kN·m</span></div>
    </div>
    <p><strong>Required:</strong> Z and σmax, stating the governing fibre.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(I=\pi d^4/64=\pi(200)^4/64=\) <strong>7.854 × 10⁷ mm⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>\(Z=\pi d^3/32=\pi(200)^3/32=\) <strong>7.854 × 10⁵ mm³</strong> (note Z = I/100 with ymax = 100 mm ✓).</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>\(\sigma_{\max}=20\times10^6/7.854\times10^5=\) <strong>25.5 MPa</strong>, compression on top and tension at the bottom for sagging.</div></div>
        <div class="answer"><span class="al">Answer</span> Z = <b>7.85 × 10⁵ mm³</b>; σmax = <b>25.5 MPa</b> at both extreme fibres.
          <div class="interpret">For the same diameter, a circular section's Z (πd³/32 ≈ 0.098d³) is only 59% of a square section's (d³/6 ≈ 0.167d³) — corners far from the NA help. Poles and round bars are therefore inefficient bending members but excellent torsion members, where material <em>near</em> the centre is wasted instead (Module 07).</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 3</span><span class="pt">I-section — bending stress from I and depth</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Flanges</span><span class="v">2 × (200 × 20 mm)</span></div>
      <div><span class="k">Web</span><span class="v">260 × 12 mm</span></div>
      <div><span class="k">Moment</span><span class="v">M = 120 kN·m (sagging)</span></div>
    </div>
    <p><strong>Required:</strong> I, Z and σmax.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Symmetric about mid-depth (300 mm overall). \(I=\frac{12(260)^3}{12}+2\left[\frac{200(20)^3}{12}+4000(140)^2\right]=\) <strong>1.746 × 10⁸ mm⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>\(Z=I/150=\) <strong>1.164 × 10⁶ mm³</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>\(\sigma_{\max}=120\times10^6/1.164\times10^6=\) <strong>103 MPa</strong> at the flange tips (compression top, tension bottom).</div></div>
        <div class="answer"><span class="al">Answer</span> I = <b>1.746 × 10⁸ mm⁴</b>, Z = <b>1.164 × 10⁶ mm³</b>, σmax = <b>103 MPa</b>.
          <div class="interpret">Compare Basic 1: the I-section uses only 11 120 mm² of material (vs 60 000 mm² for the 200 × 300 rectangle) yet reaches Z = 1.16 × 10⁶ mm³ — 39% of the big rectangle's Z at 19% of its weight. Material placement, not quantity, wins in bending.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 1</span><span class="pt">Selecting a rectangular section from Zreq</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Moment</span><span class="v">M = 90 kN·m</span></div>
      <div><span class="k">Allowable stress</span><span class="v">120 MPa</span></div>
      <div><span class="k">Width fixed</span><span class="v">b = 200 mm</span></div>
    </div>
    <p><strong>Required:</strong> the required Zreq and the exact depth; then verify with the next practical size.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Required modulus:
          <div class="math-block">\[ Z_{\text{req}}=\frac{M}{\sigma_{\text{allow}}}=\frac{90\times10^6}{120}=\mathbf{750\,000\ mm^3} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>For a rectangle \(bd^2/6 \ge Z_{\text{req}}\): \(d=\sqrt{6Z/b}=\sqrt{6(750\,000)/200}=\sqrt{22\,500}=\) <strong>150 mm</strong> exactly.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Verify: Z = 200(150)²/6 = 750 000 mm³; σmax = 90 × 10⁶/750 000 = <strong>120 MPa</strong> = σallow ✓ (and shear/deflection are separate checks).</div></div>
        <div class="answer"><span class="al">Answer</span> Zreq = <b>7.50 × 10⁵ mm³</b>; a <b>200 × 150 mm</b> rectangle is exactly adequate in bending (σmax = 120 MPa).
          <div class="interpret">In practice one rounds <em>up</em> to a stocked size and re-verifies; rounding down silently exceeds the allowable. Note the workflow order — Zreq first, geometry second — is how steel tables are used in design offices.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 2</span><span class="pt">Flitched beam — timber with steel side plates</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Timber</span><span class="v">100 × 300 mm, E = 10 GPa</span></div>
      <div><span class="k">Steel plates</span><span class="v">2 × (10 × 300 mm), E = 200 GPa</span></div>
      <div><span class="k">Moment</span><span class="v">M = 20 kN·m</span></div>
    </div>
    <p><strong>Required:</strong> stresses in timber and steel at the extreme fibres.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Modular ratio \(m=E_s/E_t=200/10=20\). Transform steel into equivalent timber: each plate width 10 × 20 = 200 mm, so \(b_{eq}=100+2(200)=\) <strong>500 mm</strong> (× 300 deep).</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>\(I_{eq}=500(300)^3/12=\) <strong>1.125 × 10⁹ mm⁴</strong>, NA at mid-depth by symmetry.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Timber extreme stress:
          <div class="math-block">\[ \sigma_t=\frac{My}{I_{eq}}=\frac{20\times10^6\times150}{1.125\times10^9}=\mathbf{2.67\ MPa} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Steel at the same y (same strain, stress × m): \(\sigma_s=m\sigma_t=20\times2.67=\) <strong>53.3 MPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> Timber <b>2.67 MPa</b>, steel <b>53.3 MPa</b>, both maximum at the top/bottom fibres (compression top, tension bottom for sagging).
          <div class="interpret">Check by composite EI: (E_tI_t + E_sI_s) with I_t = 2.25 × 10⁸, I_s = 4.5 × 10⁷ mm⁴ gives the same stresses ✓. The thin steel plates (16% of the width) carry stresses 20× the timber's at the same fibre — stiffness, not area, allocates stress in composite bending.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 1</span><span class="pt">T-section — shifted neutral axis, two fibre checks</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Flange</span><span class="v">300 × 20 mm (top)</span></div>
      <div><span class="k">Stem</span><span class="v">280 × 15 mm (300 mm overall)</span></div>
      <div><span class="k">Moment</span><span class="v">M = 80 kN·m (sagging)</span></div>
    </div>
    <p><strong>Required:</strong> NA position, I, and the extreme-fibre stresses (nature + governing fibre).</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Centroid from the bottom (stem 4200 mm² at 140 mm; flange 6000 mm² at 290 mm):
          <div class="math-block">\[ \bar{y}=\frac{4200(140)+6000(290)}{10\,200}=\mathbf{228.2\ mm} \quad(\text{71.8 mm from the top}) \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Second moment about the NA (parallel-axis):
          <div class="math-block">\[ I=\frac{15(280)^3}{12}+4200(228.2-140)^2+\frac{300(20)^3}{12}+6000(290-228.2)^2\approx\mathbf{8.32\times10^7\ mm^4} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Bottom fibre (tension, farther from NA): \(\sigma=My/I=80\times10^6(228.2)/8.32\times10^7=\) <strong>219 MPa (tension)</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Top fibre (compression): \(\sigma=80\times10^6(71.8)/8.32\times10^7=\) <strong>69.0 MPa (compression)</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> NA = <b>228.2 mm from the bottom</b>; I = <b>8.32 × 10⁷ mm⁴</b>; bottom (tension) <b>219 MPa governs</b>; top (compression) 69.0 MPa.
          <div class="interpret">A single Z would mislead: Zbottom = I/228.2 = 3.65 × 10⁵ mm³ vs Ztop = I/71.8 = 1.16 × 10⁶ mm³ (3.2× apart). Unsymmetric sections must always be checked at both fibres, with the centroid found first — the workflow this problem is really testing.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 2</span><span class="pt">RC T-beam — cracked transformed section (working stress)</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Slab (flange)</span><span class="v">1200 × 100 mm</span></div>
      <div><span class="k">Web</span><span class="v">250 mm wide, 400 mm below slab (500 total)</span></div>
      <div><span class="k">Steel</span><span class="v">As = 3000 mm² at d = 450 mm, m = 8</span></div>
      <div><span class="k">Moment</span><span class="v">M = 150 kN·m (sagging)</span></div>
    </div>
    <p><strong>Required:</strong> NA depth n, I_transformed, concrete top stress and steel stress.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Cracked section: tension concrete ignored. With NA at depth n below the top (n &gt; 100 mm, into the web), first-moment balance:
          <div class="math-block">\[ 1200(100)(n-50)+\frac{250(n-100)^2}{2}=mA_s(450-n)=24\,000(450-n) \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Solving (trial/quadratic): \(n=\) <strong>116.4 mm</strong> — just 16 mm into the web below the slab, so the flange is (nearly) fully in compression, as expected for a T-beam.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Transformed I about the NA: slab \(1.20\times10^5(66.4)^2 + 1200(100)^3/12 \approx 6.30\times10^8\); web sliver ≈ 0.004 × 10⁸; steel \(mA_s(450-n)^2 = 24\,000(333.6)^2 \approx 2.67\times10^9\). Total \(I_{tr}\approx\) <strong>3.30 × 10⁹ mm⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Concrete (top fibre): \(\sigma_c=M\,n/I_{tr}=150\times10^6(116.4)/3.30\times10^9=\) <strong>5.29 MPa</strong>. Steel: \(\sigma_s=m\,M(d-n)/I_{tr}=8(150\times10^6)(333.6)/3.30\times10^9=\) <strong>121 MPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> n = <b>116.4 mm</b>; Itr = <b>3.30 × 10⁹ mm⁴</b>; σc(top) = <b>5.29 MPa</b>; σs = <b>121 MPa</b> (tension).
          <div class="interpret">Both stresses sit comfortably within typical working limits (concrete ≈7 MPa in bending for M25 WSM, steel ≈230 MPa) — the section is concrete-efficient because the wide flange keeps σc low while the steel at lever arm ≈334 mm does the tensile work. This is the elastic core of RC design before limit-state redistribution.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 1</span><span class="pt">Shape efficiency — I-section vs equal rectangle</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Common basis</span><span class="v">Same area A = 11 120 mm², same depth 300 mm</span></div>
      <div><span class="k">I-section</span><span class="v">Flanges 2×(200×20), web 260×12, Z = 1.164 × 10⁶ mm³</span></div>
    </div>
    <p><strong>Required:</strong> the rectangle's Z on the same basis and the efficiency ratio; the moment-capacity ratio at equal allowable stress.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Equal-area rectangle at depth 300: \(b=A/d=11\,120/300=37.1\) mm (a thin wall, intentionally).</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>\(Z_{rect}=bd^2/6=37.1(300)^2/6=\) <strong>5.56 × 10⁵ mm³</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Ratio: \(Z_I/Z_{rect}=1.164\times10^6/5.56\times10^5=\) <strong>2.09</strong>. At the same σallow, \(M=σ_{allow}Z\) is 2.09× larger for the I-section at <em>identical weight and depth</em>.</div></div>
        <div class="answer"><span class="al">Answer</span> Zrect = <b>5.56 × 10⁵ mm³</b>; the I-section is <b>2.09×</b> more efficient in bending at equal area and depth.
          <div class="interpret">The rectangle wastes its area near the NA where σ ≈ 0; the I puts it in the flanges where σ is maximum. Real rolled sections push further (narrower webs, wider flanges), reaching Z/A ratios even higher — shape, not substance, is the structural engineer's lever in flexure.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 2</span><span class="pt">Design selection — I-section vs rectangle at equal strength</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Moment</span><span class="v">M = 250 kN·m</span></div>
      <div><span class="k">Allowable stress</span><span class="v">σallow = 240 MPa</span></div>
      <div><span class="k">Candidates</span><span class="v">Module I-section (Z = 1.164 × 10⁶ mm³, A = 11 120 mm²); rectangle b = 200 mm</span></div>
    </div>
    <p><strong>Required:</strong> Zreq; verification of the I-section; required rectangle depth (rounded up) and its weight relative to the I-section.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(Z_{\text{req}}=250\times10^6/240=\) <strong>1.042 × 10⁶ mm³</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>I-section: \(\sigma=250\times10^6/1.164\times10^6=\) <strong>215 MPa ≤ 240 ✓</strong> (89% utilised).</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Rectangle (b = 200): \(d=\sqrt{6Z_{req}/b}=\sqrt{6(1.042\times10^6)/200}=176.8\) mm → adopt <strong>180 mm</strong>: Z = 200(180)²/6 = 1.080 × 10⁶ mm³, σ = 231 MPa ✓.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Weights ∝ area: rectangle 200 × 180 = 36 000 mm² vs I-section 11 120 mm² → the rectangle is <strong>3.24× heavier</strong> for the same moment capacity.</div></div>
        <div class="answer"><span class="al">Answer</span> Zreq = <b>1.042 × 10⁶ mm³</b>; I-section OK at <b>215 MPa</b>; rectangle needs <b>200 × 180 mm</b> (231 MPa) weighing <b>3.24×</b> more.
          <div class="interpret">Design is selection under constraint: both candidates satisfy bending, but the I-section wins on weight by a factor of three — before counting its shear dominance (Module 06) and standard availability. The rectangle is not "wrong", just extravagant: flexure rewards material placed far from the NA.</div>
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
  sub: "Section selection, RC transformed design, prestress limits, and why shapes beat areas.",
  html: String.raw`
<p>σ = My/I is applied thousands of times a day — every time a beam size is chosen, a stress is checked, or a crack is diagnosed. The decisions below are its daily work.</p>

<h3>1. Steel beam selection</h3>
<p>Design offices work exactly as Intermediate 1: Zreq = M/σallow from the BMD envelope, then the lightest tabled section with Z ≥ Zreq, verified for σmax, shear (Module 06) and deflection (Module 09). Competitive 2's 3.24× weight lesson is why rolled I-sections exist.</p>

<h3>2. Reinforced-concrete beams</h3>
<p>Working-stress design uses the cracked transformed section (Advanced 2): NA from transformed first moments, σc from My/I, σs = m·σc-level value. Limit-state design replaces the triangle with an equivalent rectangular stress block, but the geometry hunt (find n, then lever arm) is identical.</p>

<h3>3. Timber joists and flitched beams</h3>
<p>Timber sizes come from Z = bd²/6 with species-grade allowable stresses; flitched (steel-plated) timber is the transformed-section method with m = Es/Et ≈ 20 (Intermediate 2). Depth dominates: doubling d quadruples Z at equal width.</p>

<h3>4. Prestressed concrete</h3>
<p>At transfer, extreme-fibre stresses σ = P/A ± Pe/I ∓ M/I must stay within limits (often zero tension). Every term is Module 05 flexure plus uniform compression — the prestress eccentricity e enters exactly as a moment Pe.</p>

<h3>5. Crane girders and runway beams</h3>
<p>Endurance limits at the flange tips (σmax = M/Z under the moving trolley) govern; fatigue detail categories then check the web–flange junction. Section choice balances Z (bending) against web shear area (Module 06).</p>

<h3>6. Pipe bridges and culvert slabs</h3>
<p>A pipe spanning between supports is a beam: σmax = M/Z with Z of the circular annulus π(D⁴−d⁴)/(32D) checks wall stress; support spacing follows from both σmax and deflection.</p>

<h3>7. Water-tank roof beams and slabs</h3>
<p>Roof beams are sized by Zreq from hydrostatic + imposed loads; the same sections must then pass shear at the NA (Module 06) and crack-width checks that limit steel stress — all downstream of σ = My/I.</p>

<h3>8. Forensic diagnosis</h3>
<p>Extreme-fibre crushing (compression failure at the top of an overloaded sagging beam) vs mid-depth diagonal cracks (shear/principal tension) vs deflection distress: the <em>location</em> through the depth identifies the action, because σ and τ peak at opposite fibres.</p>

<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">The design habit for this module</b>
    <p>Mark the NA first. Compute I about it. Z = I/ymax (both fibres if unsymmetric). σmax = M/Z; design check Z ≥ M/σallow. Composite? Transform first, then the same steps.</p>
  </div>
</div>
`
},

{
  id: "formulas",
  title: "Important Formulas & Shortcuts",
  sub: "Flexure law, section moduli, design by Z, and composite transformation on one sheet.",
  html: String.raw`
<h3>Core flexure relations</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Formula</th><th>Conditions / notes</th></tr></thead>
  <tbody>
    <tr><td>Bending stress</td><td class="num">σ = My/I</td><td>y from NA; sagging: compression top, tension bottom</td></tr>
    <tr><td>Extreme-fibre stress</td><td class="num">σmax = M/Z, Z = I/ymax</td><td>ymax at the farther fibre for unsymmetric sections</td></tr>
    <tr><td>Curvature</td><td class="num">κ = 1/ρ = M/(EI)</td><td>Seed of EI y″ = M (Module 09)</td></tr>
    <tr><td>Strain</td><td class="num">ε = y/ρ</td><td>Linear in y; zero at NA</td></tr>
    <tr><td>NA condition (pure bending)</td><td class="num">∫y dA = 0 (centroid)</td><td>Composite: centroid of transformed section</td></tr>
    <tr><td>Stress at a level</td><td class="num">σ(y) = σmax·(y/ymax)</td><td>Linear interpolation from the NA</td></tr>
  </tbody>
</table>
</div>

<h3>Section moduli and design</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Section</th><th>Z</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Rectangle b × d</td><td class="num">bd²/6</td><td>I = bd³/12, ymax = d/2</td></tr>
    <tr><td>Solid circle ⌀d</td><td class="num">πd³/32</td><td>I = πd⁴/64</td></tr>
    <tr><td>Hollow circle D/dᵢ</td><td class="num">π(D⁴−dᵢ⁴)/(32D)</td><td>Thin tube ≈ (π/4)D²t classically</td></tr>
    <tr><td>I-section</td><td class="num">I/(D/2)</td><td>Flange tips govern; tables list Z</td></tr>
    <tr><td>T-section</td><td class="num">I/ytop, I/ybot</td><td>Two moduli — check both fibres</td></tr>
    <tr><td>Required Z (design)</td><td class="num">Zreq = M/σallow</td><td>Select Z ≥ Zreq, then verify σmax</td></tr>
  </tbody>
</table>
</div>

<h3>Composite sections</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Item</th><th>Rule</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Modular ratio</td><td class="num">m = E2/E1</td><td>Width of material 2 scales by m in the transform</td></tr>
    <tr><td>Stress in material 2</td><td class="num">σ2 = m·σ1 at same y</td><td>Same strain; stresses in ratio of moduli</td></tr>
    <tr><td>RC cracked NA</td><td class="num">First moment compression = m·As·(d−n)</td><td>Tension concrete ignored</td></tr>
  </tbody>
</table>
</div>

<h3>Shortcuts and sanity checks</h3>
<ul>
  <li><strong>Rectangle shortcut:</strong> skip I — Z = bd²/6 directly.</li>
  <li><strong>Depth leverage:</strong> Z ∝ d² (rectangle): +10% depth ≈ +21% strength at equal width.</li>
  <li><strong>Units:</strong> M in N·mm with mm geometry gives MPa directly (1 kN·m = 10⁶ N·mm).</li>
  <li><strong>NA first:</strong> for unsymmetric sections, centroid by first moments before any I or σ.</li>
  <li><strong>Both fibres:</strong> unsymmetric ⇒ two σ checks; the farther fibre usually governs.</li>
  <li><strong>Zero check:</strong> σ = 0 at the NA always; a non-zero answer there means y was measured from the wrong origin.</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Z is the whole design in one number</b>
    <p>For elastic bending, a section's strength is exhausted by Z: capacity M = σallow·Z. Two sections with equal Z are equally strong in bending (shear and deflection then break the tie) — which is why tables lead with Z.</p>
  </div>
</div>
`
},

{
  id: "mistakes",
  title: "Common Mistakes",
  sub: "Wrong origin for y, single-Z for unsymmetric sections, and unit slips in M.",
  html: String.raw`
<p>Flexure questions reward careful geometry more than clever algebra. The recurring errors:</p>

<h3>1. y measured from the wrong origin</h3>
<p><strong>Wrong:</strong> σ = My/I with y from the top fibre. <strong>Right:</strong> y is from the <em>neutral axis</em> (centroid for homogeneous sections). Mark the NA on the sketch before substituting — every time.</p>

<h3>2. Single Z for an unsymmetric section</h3>
<p>A T-section has Ztop ≠ Zbottom. Quoting one Z (usually mid-depth) misses the governing fibre by a factor of three in Advanced 1. <strong>Right:</strong> compute ȳ, then both moduli, then both stresses.</p>

<h3>3. M in kN·m with mm geometry</h3>
<p>σ = My/I needs consistent units: M in N·mm (×10⁶ from kN·m) with y, I in mm, mm⁴ for MPa. The 1000× slip is the most frequent numerical error in this topic.</p>

<h3>4. I about the wrong axis</h3>
<p>I must be about the neutral (centroidal) axis for the bending plane. Using I about the base (via parallel axis forgotten, or about the wrong centroidal axis) corrupts every downstream stress.</p>

<h3>5. Forgetting the parallel-axis term</h3>
<p>Flange I = own I + A·d². In Advanced 1 the parallel terms dominate (the flange's own I is negligible). Omitting A·d² understates I several-fold.</p>

<h3>6. Composite stress read without m</h3>
<p>Transformed-section analysis gives material-1 stress directly; material-2 stress needs the factor m at the same y. Reporting σ1 for the steel underestimates it 8–20×.</p>

<h3>7. Width scaling forgotten in transforms</h3>
<p>Transforming steel to concrete scales its <em>width</em> by m (areas and I follow from the scaled geometry). Scaling the area without reshaping the width breaks the I calculation.</p>

<h3>8. Cracked-section NA solved on the gross section</h3>
<p>For RC bending the tension concrete is ignored: the NA comes from transformed compression area vs m·As alone. Including tension concrete overstates stiffness and understates steel stress.</p>

<h3>9. σmax located at the NA (or mid-depth by habit)</h3>
<p>Maximum stress is at the <em>farthest</em> fibre from the NA. For unsymmetric sections that is rarely mid-depth. State the fibre (top/bottom) with every σmax.</p>

<h3>10. Design rounded down</h3>
<p>Zreq met "approximately" from below exceeds σallow. <strong>Right:</strong> select Z ≥ Zreq, then verify σmax = M/Z explicitly.</p>

<h3>11. Rectangle Z misremembered</h3>
<p>Z = bd²/6 (not bd²/12 — that is half of I/d... I = bd³/12, Z = I/(d/2) = bd²/6). The factor-of-two slip is endemic; derive it in five seconds rather than trusting memory under pressure.</p>

<h3>12. Elastic Z used for plastic capacity</h3>
<p>σallow·Z is elastic capacity (first yield). Ultimate plastic moment Mp = σy·Zp is larger and belongs to Part B. Mixing the two overstates elastic design or understates collapse reserve.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">A five-second self-check</b>
    <p>(1) NA marked at the centroid? (2) I about that NA (parallel axis included)? (3) y from the NA? (4) Both fibres if unsymmetric? (5) M in N·mm? Five questions catch almost every error in this topic.</p>
  </div>
</div>
`
}
);
