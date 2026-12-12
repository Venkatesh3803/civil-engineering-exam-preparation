/* ============================================================
   TOPIC som-01 — Part 2: sections 7–11
   Compound-bar bridge, solved problems, applications,
   formula summary and common mistakes.
   ============================================================ */

window.SOM01.sections.push(
{
  id: "gateway",
  title: "Compound Bars & Temperature — The Next Step",
  sub: "Two ideas that turn a single bar into a structural system: shared load and restrained expansion.",
  html: String.raw`
<p>Everything so far assumed one material, free to deform. Real construction rarely allows that. Reinforced concrete bonds steel to concrete; a pipeline is fixed between thrust blocks; a steel rod passes through an aluminium sleeve. Two new questions appear, and they are the seeds of the next module.</p>

<h3>Idea 1 — Members sharing a load (compound bars)</h3>
<p>If two materials are connected so that they must deform together, then their elongations are equal. Because each material has its own stiffness, the stiffer one attracts more load. The analysis is a pair of statements:</p>
<div class="math-block">\[ \underbrace{P=P_1+P_2}_{\text{equilibrium}}\qquad\text{and}\qquad \underbrace{\delta_1=\delta_2}_{\text{compatibility}} \]</div>
<p>With δᵢ = PᵢL/(AᵢEᵢ), compatibility gives P₁/(A₁E₁) = P₂/(A₂E₂), so</p>
<div class="math-block">\[ \frac{P_1}{P_2}=\frac{A_1E_1}{A_2E_2} \]</div>
<p>Load follows stiffness. This single ratio explains why a 1% steel area in a concrete column can carry a disproportionate share of the load, and why a steel core inside an aluminium sleeve is an efficient way to stiffen a member without adding much weight.</p>

<h3>Idea 2 — Restrained expansion (temperature stresses)</h3>
<p>A free bar heated by ΔT expands by αΔTL and develops <em>no stress</em>. If both ends are held, the bar cannot expand; the supports push back, generating a compressive stress. The compatibility statement is: free expansion minus elastic shortening must equal the actual (zero) movement.</p>
<div class="math-block">\[ \alpha\Delta T L-\frac{PL}{AE}=0\quad\Longrightarrow\quad P=AE\alpha\Delta T\quad\Longrightarrow\quad \sigma=E\alpha\Delta T \]</div>
<p>The length cancels — a striking result. A fully restrained bar's thermal stress depends on material and temperature change, not on how long it is. What changes with length is the force, because the area must grow with length to carry it.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Where this goes next</b>
    <p><strong>Module 02 — Compound Bars &amp; Temperature Stresses</strong> develops both ideas fully: stepped composite members, the modular-ratio (transformed section) method, partial restraint, yielding of one component, and the design of expansion joints in pipelines and bridges. The equations above are the destination; that module shows the road.</p>
  </div>
</div>

<div class="viz" data-viz="composite-bar">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> 3D preview · steel core inside a concrete column</div>
    <span class="viz-badge">THREE.JS · LIVE</span>
  </div>
  <div class="viz-stage">
    <div class="viz-fallback">WebGL is unavailable, but the load-sharing numbers below still respond to the sliders.</div>
  </div>
  <div class="viz-controls" style="grid-template-columns:1fr 1fr">
    <div class="ctrl">
      <label>Total axial load <b data-out="P">2000 kN</b></label>
      <input type="range" data-in="P" min="200" max="5000" value="2000" step="100" />
    </div>
    <div class="ctrl">
      <label>Steel area <b data-out="As">0.8 %</b></label>
      <input type="range" data-in="ratio" min="0.2" max="10" value="0.8" step="0.1" />
    </div>
  </div>
  <div class="viz-readout">
    <span>σ<sub>c</sub> = <b data-out="sc">11.84 MPa</b></span>
    <span>σ<sub>s</sub> = <b data-out="ss">95 MPa</b></span>
    <span>steel carries <b data-out="share">6.1 %</b></span>
    <span>m = E<sub>s</sub>/E<sub>c</sub> = <b data-out="tot">8.0</b></span>
  </div>
</div>
<p class="viz-note">Drag to orbit the cutaway. At about 0.8% steel area the steel carries about 6% of the load — nearly eight times its share of the area — because it is eight times stiffer than the concrete. Increase the steel percentage and watch its load share rise faster than its area fraction: this is the compound-bar principle in action.</p>

<div class="derive">
  <div class="derive-head">Preview calculation — steel core in a concrete column</div>
  <div class="derive-body">
    <div class="step-row"><div class="sn">1</div><div class="sx">A 400 × 400 mm concrete column contains four 20 mm bars (total steel area 1257 mm²). E<sub>s</sub> = 200 GPa, E<sub>c</sub> = 25 GPa. Axial load 2000 kN. Find the stress in each material.</div></div>
    <div class="step-row"><div class="sn">2</div><div class="sx">Net concrete area = 160 000 − 1257 = 158 743 mm². Compatibility: ε is the same in both. Equilibrium:
      <div class="math-block">\[ P=\sigma_c A_c+\sigma_s A_s,\qquad \sigma_s=\frac{E_s}{E_c}\sigma_c=8\sigma_c \]</div></div></div>
    <div class="step-row"><div class="sn">3</div><div class="sx">Substitute: 2 000 000 = σ<sub>c</sub>(158 743 + 8 × 1257) = σ<sub>c</sub>(168 799). Hence σ<sub>c</sub> = 11.85 MPa and σ<sub>s</sub> = 94.8 MPa.</div></div>
    <div class="step-row"><div class="sn">4</div><div class="sx"><strong>Interpretation:</strong> steel is less than 1% of the area but carries about 6% of the load (8 × 1257/168 799 ≈ 0.060). The modular ratio does the work. For service loads the steel stress is well below yield — but under ultimate load the concrete would crush first, transferring even more load to the steel, which is exactly the ductility mechanism reinforced concrete relies on.</div></div>
  </div>
</div>
`
},

{
  id: "problems",
  title: "Solved Numerical Problems",
  sub: "Nine problems in four tiers — basic, intermediate, advanced and competitive — each solved with units, assumptions and interpretation.",
  html: String.raw`
<p>Work each problem on paper before opening the solution. The objective is not the answer; it is the habit of writing down data, checking units, stating assumptions, and interpreting the result. In an examination, the interpretation is often worth as much as the number.</p>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 1</span><span class="pt">Stress, strain and elongation of a steel rod</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Diameter</span><span class="v">20 mm</span></div>
      <div><span class="k">Length</span><span class="v">2.5 m = 2500 mm</span></div>
      <div><span class="k">Load</span><span class="v">50 kN (tension)</span></div>
      <div><span class="k">E</span><span class="v">200 GPa</span></div>
      <div><span class="k">μ</span><span class="v">0.30</span></div>
    </div>
    <p><strong>Required:</strong> axial stress, axial strain, elongation, change in diameter, and factor of safety against yield (σ<sub>y</sub> = 250 MPa).</p>
    <details class="sol" open>
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Area: A = πd²/4 = π(20)²/4 = <strong>314.16 mm²</strong>. (Keep area in mm² so that N/mm² = MPa.)</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Stress: σ = P/A = 50 000/314.16 = <strong>159.2 MPa</strong> (tension).</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Since σ &lt; 250 MPa, the material is elastic. ε = σ/E = 159.2/200 000 = <strong>7.96 × 10⁻⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Elongation: δ = εL = 7.96 × 10⁻⁴ × 2500 = <strong>1.99 mm</strong>. Check: δ = PL/AE = 50 000 × 2500/(314.16 × 200 000) = 1.99 mm ✓</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>Lateral strain = −με = −0.3 × 7.96 × 10⁻⁴ = −2.388 × 10⁻⁴. Change in diameter = −2.388 × 10⁻⁴ × 20 = <strong>−0.00478 mm</strong> (contraction).</div></div>
        <div class="sol-step"><div class="sl">Step 6</div><div>Factor of safety = 250/159.2 = <strong>1.57</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> σ = <b>159.2 MPa</b>; ε = <b>7.96 × 10⁻⁴</b>; δ = <b>1.99 mm</b>; Δd = <b>−0.0048 mm</b>; FoS = <b>1.57</b>.
          <div class="interpret">The rod is safe but not generously so. At 1.57, a modest overload or a small reduction in diameter would push it past yield. A 24 mm rod would reduce the stress to 110 MPa — illustrating the power of the d² term.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 2</span><span class="pt">Shortening of a concrete column</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Section</span><span class="v">300 × 300 mm</span></div>
      <div><span class="k">Length</span><span class="v">3.0 m</span></div>
      <div><span class="k">Load</span><span class="v">900 kN (compression)</span></div>
      <div><span class="k">E<sub>c</sub></span><span class="v">25 GPa</span></div>
    </div>
    <p><strong>Required:</strong> compressive stress and shortening. Comment on serviceability.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>A = 300 × 300 = <strong>90 000 mm²</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>σ = 900 000/90 000 = <strong>10 MPa</strong> (compression).</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>ε = σ/E = 10/25 000 = 4.0 × 10⁻⁴. δ = εL = 4.0 × 10⁻⁴ × 3000 = <strong>1.20 mm</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> σ = <b>10 MPa</b>; δ = <b>1.20 mm</b>.
          <div class="interpret">10 MPa is about one-third of a typical M30 concrete strength, so the column is comfortable in the short term. But concrete creeps: under sustained load the shortening may become 2–3 times the elastic value, i.e. 2.4–3.6 mm. For a tank staging, that differential movement must be allowed for in pipe connections.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 3</span><span class="pt">Finding E from a measured extension</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Wire</span><span class="v">4 mm diameter</span></div>
      <div><span class="k">Length</span><span class="v">2.0 m</span></div>
      <div><span class="k">Load</span><span class="v">1.5 kN</span></div>
      <div><span class="k">Extension</span><span class="v">1.6 mm</span></div>
    </div>
    <p><strong>Required:</strong> Young's modulus and the probable material.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>A = π(4)²/4 = <strong>12.566 mm²</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>ε = δ/L = 1.6/2000 = <strong>8.0 × 10⁻⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>σ = P/A = 1500/12.566 = <strong>119.4 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>E = σ/ε = 119.4/(8.0 × 10⁻⁴) = <strong>1.492 × 10⁵ MPa = 149 GPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> E ≈ <b>149 GPa</b>.
          <div class="interpret">This is far below steel (200 GPa) and above aluminium (70 GPa); it matches brass or a copper alloy (typically 100–150 GPa). The measurement is sensitive to the actual diameter: a 0.1 mm error in d changes A by 5% and therefore E by 5%. This is why extensometer-based tests use a known gauge length and a calibrated diameter.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 1</span><span class="pt">Stepped bar with multiple axial loads</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Segment AB</span><span class="v">300 mm, 300 mm²</span></div>
      <div><span class="k">Segment BC</span><span class="v">300 mm, 500 mm²</span></div>
      <div><span class="k">Segment CD</span><span class="v">300 mm, 200 mm²</span></div>
      <div><span class="k">Loads</span><span class="v">15 kN at B, 25 kN at C, 10 kN at D (all downward)</span></div>
      <div><span class="k">E</span><span class="v">200 GPa</span></div>
    </div>
    <p>The bar is fixed at A and hangs vertically. Neglect self-weight. Find the total elongation and the maximum stress.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Find internal forces from the free end upward (tension positive):<br>N<sub>CD</sub> = 10 kN; N<sub>BC</sub> = 10 + 25 = 35 kN; N<sub>AB</sub> = 10 + 25 + 15 = 50 kN.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Elongation of each segment, δ = NL/AE:
          <div class="math-block">\[ \delta_{AB}=\frac{50\,000(300)}{300(200\,000)}=0.250\ \text{mm} \]</div>
          <div class="math-block">\[ \delta_{BC}=\frac{35\,000(300)}{500(200\,000)}=0.105\ \text{mm} \]</div>
          <div class="math-block">\[ \delta_{CD}=\frac{10\,000(300)}{200(200\,000)}=0.075\ \text{mm} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Total: δ = 0.250 + 0.105 + 0.075 = <strong>0.430 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Stresses: σ<sub>AB</sub> = 50 000/300 = 166.7 MPa; σ<sub>BC</sub> = 35 000/500 = 70 MPa; σ<sub>CD</sub> = 10 000/200 = 50 MPa. Maximum = <strong>166.7 MPa</strong> in AB.</div></div>
        <div class="answer"><span class="al">Answer</span> δ = <b>0.430 mm</b>; σ<sub>max</sub> = <b>166.7 MPa</b> (segment AB).
          <div class="interpret">The top segment carries the largest force but has the smallest area — a double penalty, and the reason stepped shafts and hangers are designed with the largest section near the support. Note that the total elongation is dominated by AB (58%), not by the longest segment (all are equal here).</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 2</span><span class="pt">Self-weight shortening of a concrete pier</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Height</span><span class="v">30 m</span></div>
      <div><span class="k">Density</span><span class="v">2400 kg/m³</span></div>
      <div><span class="k">E</span><span class="v">25 GPa</span></div>
    </div>
    <p><strong>Required:</strong> elastic shortening due to self-weight, and the stress at the base. Assume a uniform prismatic section.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>For self-weight, the internal force grows linearly from zero at the top to W at the base. The elongation is δ = ρgL²/(2E), independent of cross-sectional area.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Substitute: δ = (2400)(9.81)(30²)/(2 × 25 × 10⁹) = 21.19 × 10⁶/(50 × 10⁹) = <strong>4.24 × 10⁻⁴ m = 0.424 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Base stress σ = ρgL = 2400 × 9.81 × 30 = 0.706 × 10⁶ Pa = <strong>0.706 MPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> δ = <b>0.424 mm</b>; base stress = <b>0.71 MPa</b>.
          <div class="interpret">Self-weight stress is negligible compared with concrete strength, but the shortening is not negligible for precision plant: it is of the same order as the elastic shortening under live load. In tall piers, creep and shrinkage add several times this value, which is why bearings and expansion joints are designed for cumulative movement, not just elastic strain.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 1</span><span class="pt">Tapered circular bar — exact integration</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Length</span><span class="v">300 mm</span></div>
      <div><span class="k">Diameters</span><span class="v">30 mm → 15 mm (linear taper)</span></div>
      <div><span class="k">Load</span><span class="v">50 kN</span></div>
      <div><span class="k">E</span><span class="v">200 GPa</span></div>
    </div>
    <p><strong>Required:</strong> elongation using exact integration, and comparison with the average-diameter approximation.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>At distance x from the larger end, d(x) = d₁ + (d₂ − d₁)x/L. Area A(x) = (π/4)d(x)².</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>δ = ∫ P dx/(A(x)E). With the substitution u = d(x), dx = L du/(d₂ − d₁):
          <div class="math-block">\[ \delta=\frac{4PL}{\pi E(d_1-d_2)}\int_{d_1}^{d_2}\frac{du}{u^2}=\frac{4PL}{\pi E\,d_1d_2} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Substitute SI values: δ = 4(50 000)(0.3)/[π(200 × 10⁹)(0.030)(0.015)] = 60 000/(2.827 × 10⁸) = <strong>2.12 × 10⁻⁴ m = 0.212 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Average-diameter approximation: d<sub>avg</sub> = 22.5 mm, A = 397.6 mm². δ ≈ PL/(AE) = 50 000(300)/(397.6 × 200 000) = 0.189 mm, which is <strong>11% low</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> δ = <b>0.212 mm</b>; the average-area estimate underestimates by 11%.
          <div class="interpret">The exact result depends on the product d₁d₂, not on the mean diameter. Because area varies as d², the thin end is disproportionately compliant; averaging the diameter therefore overestimates the effective area. Use the integral (or the product formula) whenever the taper is significant.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 2</span><span class="pt">Strain energy, resilience and a design check</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Tie rod</span><span class="v">25 mm diameter, 4 m long</span></div>
      <div><span class="k">Working stress</span><span class="v">120 MPa</span></div>
      <div><span class="k">E</span><span class="v">200 GPa</span></div>
      <div><span class="k">σ<sub>y</sub></span><span class="v">250 MPa</span></div>
    </div>
    <p><strong>Required:</strong> elastic strain energy stored, energy density, modulus of resilience, and the extension.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>A = π(25)²/4 = 490.9 mm²; P = σA = 120 × 490.9 = 58.9 kN.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>δ = σL/E = 120 × 4000/200 000 = <strong>2.40 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>U = ½Pδ = ½(58 900)(0.0024) = <strong>70.7 J</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Volume V = 490.9 × 4000 = 1.963 × 10⁶ mm³ = 1.963 × 10⁻³ m³. Energy density u = U/V = 70.7/1.963 × 10⁻³ = <strong>36.0 kJ/m³</strong>. Check: σ²/2E = (120 × 10⁶)²/(2 × 200 × 10⁹) = 36.0 kJ/m³ ✓</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>Modulus of resilience at yield: u<sub>r</sub> = σ<sub>y</sub>²/2E = (250 × 10⁶)²/(2 × 200 × 10⁹) = <strong>156.3 kJ/m³</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> U = <b>70.7 J</b>; u = <b>36 kJ/m³</b>; u<sub>r</sub> = <b>156 kJ/m³</b>; δ = <b>2.40 mm</b>.
          <div class="interpret">At working stress the rod stores only 23% of the energy it could store at yield. If the rod is part of a system subject to impact, the extra elastic reserve before yield is what limits the dynamic stress. Note the units: 1 N/mm² = 1 MJ/m³, a conversion worth remembering.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 1</span><span class="pt">Two materials in series — equal force, unequal strain</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Steel segment</span><span class="v">300 mm, d = 20 mm, E = 200 GPa</span></div>
      <div><span class="k">Copper segment</span><span class="v">200 mm, d = 20 mm, E = 100 GPa</span></div>
      <div><span class="k">Load</span><span class="v">20 kN</span></div>
    </div>
    <p><strong>Required:</strong> total elongation and the stress in each material. (A classic "series composite" trap: the force is common, not the stress.)</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Because the bars are in series, the same axial force passes through both: N<sub>s</sub> = N<sub>c</sub> = 20 kN.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>A = 314.16 mm² for both. Stresses: σ<sub>s</sub> = σ<sub>c</sub> = 20 000/314.16 = <strong>63.7 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Strains differ because E differs: ε<sub>s</sub> = 63.7/200 000 = 3.18 × 10⁻⁴; ε<sub>c</sub> = 63.7/100 000 = 6.37 × 10⁻⁴.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Elongations: δ<sub>s</sub> = 3.18 × 10⁻⁴ × 300 = 0.0955 mm; δ<sub>c</sub> = 6.37 × 10⁻⁴ × 200 = 0.1273 mm. Total = <strong>0.2228 mm</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> δ = <b>0.223 mm</b>; both stresses = <b>63.7 MPa</b>.
          <div class="interpret">Equal areas produce equal stress; the softer copper does most of the stretching (57% of the total) despite being the shorter segment. In a parallel composite bar the logic reverses: equal strain, unequal stress. Identifying series vs parallel is the first step in every composite-bar problem.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 2</span><span class="pt">Reverse problem — load from a measured diameter change</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Bar</span><span class="v">20 mm diameter</span></div>
      <div><span class="k">Diameter decrease</span><span class="v">0.006 mm</span></div>
      <div><span class="k">E</span><span class="v">200 GPa</span></div>
      <div><span class="k">μ</span><span class="v">0.30</span></div>
    </div>
    <p><strong>Required:</strong> the axial tensile load. This is the principle used by lateral strain gauges and by diametral extensometers.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Lateral strain: ε<sub>lat</sub> = Δd/d = −0.006/20 = −3.0 × 10⁻⁴.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Axial strain: ε = −ε<sub>lat</sub>/μ = 3.0 × 10⁻⁴/0.30 = <strong>1.0 × 10⁻³</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Stress: σ = Eε = 200 000 × 1.0 × 10⁻³ = <strong>200 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Force: P = σA = 200 × 314.16 = <strong>62 832 N ≈ 62.8 kN</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> P ≈ <b>62.8 kN</b>.
          <div class="interpret">The calculation assumes the bar is still elastic at 200 MPa (true for steel with σ<sub>y</sub> ≥ 250 MPa) and that the diameter measurement is accurate to better than 0.001 mm. In practice, lateral strain measurement is a powerful way to determine load in a prestressing tendon without a load cell.</div>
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
  sub: "Where this theory decides wall thickness, joint spacing, anchor length and column size in real projects.",
  html: String.raw`
<p>Simple stress and strain is not a preliminary topic to be left behind; it is used daily on site and in design offices. The examples below are chosen to show the decision each calculation actually controls.</p>

<h3>1. Water transmission mains (the HMWSSB core business)</h3>
<p>A buried steel main carries water at pressure p. The pipe wall is in tension in two directions: circumferential (hoop) and longitudinal. The hoop stress is approximately σ<sub>h</sub> = pd/2t, which is a thin-cylinder result developed in Module 10, but the logic is already familiar: pressure × area must be resisted by stress × wall area.</p>
<ul>
  <li><strong>Wall thickness selection.</strong> For a 1200 mm main at 8 bar (0.8 MPa) with allowable stress 140 MPa: t = pd/(2σ) = 0.8 × 1200/(2 × 140) = 3.4 mm. Corrosion allowance and handling stiffness usually raise this to 8–10 mm — a reminder that the stress calculation sets the <em>minimum</em>, not necessarily the final, thickness.</li>
  <li><strong>Thrust blocks at bends.</strong> The axial force at a bend is pA; the block must transfer it to the soil. The anchor reinforcement is designed from the tensile stress in the bars.</li>
  <li><strong>Thermal movement.</strong> A surface-laid steel pipe expands by αΔTL. For α = 12 × 10⁻⁶/°C, ΔT = 40 °C and L = 100 m, the free movement is 48 mm. If the pipe is anchored at both ends, the same temperature change generates σ = EαΔT = 200 × 10⁹ × 12 × 10⁻⁶ × 40 = 96 MPa — a substantial fraction of the allowable stress, and a frequent cause of joint failure when expansion loops are omitted.</li>
</ul>

<h3>2. Elevated service reservoirs and staging</h3>
<p>The columns of a 500 m³ elevated tank may carry 2000–4000 kN each. The design is governed by a combination of compressive stress, buckling (Module 15) and shortening. Elastic shortening is small, but differential shortening between columns — caused by unequal load or creep — tilts the tank and induces bending in the staging. Strain, not just stress, is therefore a design quantity.</p>

<h3>3. Reinforced concrete</h3>
<p>Steel and concrete are bonded, so they share strain. The modular ratio m = E<sub>s</sub>/E<sub>c</sub> ≈ 8 converts steel area into an equivalent concrete area for stress calculation. A 1% reinforcement ratio therefore behaves like 8% additional concrete — enough to change the stiffness of a column appreciably. This is the compound-bar problem of the next module, applied millions of times a day in design offices.</p>

<h3>4. Prestressed concrete pipes and tanks</h3>
<p>High-tensile wire (E ≈ 200 GPa, σ<sub>u</sub> ≈ 1700 MPa) is wound under controlled tension around a concrete core. The wire strain is monitored during winding: a 0.5% strain corresponds to 1000 MPa — a stress that would yield ordinary mild steel many times over. The design relies on the linearity of the wire up to 70–80% of its ultimate strength, and on the concrete remaining in compression under service load.</p>

<h3>5. Steel trusses and pipe bridges</h3>
<p>Every member of a pin-jointed truss is a two-force member. The analysis gives axial force; P/A gives stress; comparison with yield (tension) or buckling capacity (compression) gives the section. The top chord of a 40 m span truss may carry 1500 kN in compression; a 200 × 200 × 12 angle section has an area of about 4500 mm², giving 333 MPa — far too high, so the section is increased or the chord is braced against buckling. The simple formula is the first line of defence; stability checks follow.</p>

<h3>6. Rock anchors and foundation tie-downs</h3>
<p>An uplift of 800 kN on a base slab may be resisted by four 32 mm high-tensile bars. Each bar carries 200 kN, giving σ = 249 MPa — close to the yield of ordinary steel, so high-strength bars (σ<sub>y</sub> ≈ 800 MPa) are used. The bond length is then designed so that the grout–rock interface can transfer the same force without exceeding its shear strength. Stress calculation sets the bar size; a different stress calculation sets the anchorage length.</p>

<h3>7. Condition monitoring and proof testing</h3>
<p>Strain gauges bonded to a bridge girder measure ε directly. With E known, σ = Eε gives the actual stress under a test load. A proof load test compares measured strain with the predicted value; a significant difference indicates cracking, slip or unexpected load paths. This is the same equation as in the textbook, applied to a structure in service.</p>

<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">The engineering habit</b>
    <p>In every application, the sequence is identical: <strong>idealise the geometry → identify the load path → compute P and A → obtain stress → compare with a limit → check deformation → state the assumption that could invalidate the result.</strong> The numbers change; the sequence does not.</p>
  </div>
</div>
`
},

{
  id: "formulas",
  title: "Important Formulas & Shortcuts",
  sub: "A one-page revision sheet with applicability conditions and the shortcuts that save examination time.",
  html: String.raw`
<h3>Core formulae</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Formula</th><th>Conditions / notes</th></tr></thead>
  <tbody>
    <tr><td>Normal stress</td><td class="num">σ = P/A</td><td>Uniform section, centroidal axial load, away from ends</td></tr>
    <tr><td>Engineering strain</td><td class="num">ε = δ/L</td><td>Small, uniform deformation</td></tr>
    <tr><td>Hooke's law</td><td class="num">σ = Eε</td><td>Linear elastic, isotropic, below proportional limit</td></tr>
    <tr><td>Elongation</td><td class="num">δ = PL/AE</td><td>Prismatic bar, constant P, E</td></tr>
    <tr><td>Stiffness</td><td class="num">k = AE/L</td><td>Force per unit extension</td></tr>
    <tr><td>Stepped bar</td><td class="num">δ = Σ PᵢLᵢ/AᵢEᵢ</td><td>Internal force in each segment</td></tr>
    <tr><td>Tapered circular bar</td><td class="num">δ = 4PL/(πEd₁d₂)</td><td>Linear taper, constant P</td></tr>
    <tr><td>Self-weight</td><td class="num">δ = ρgL²/2E</td><td>Uniform hanging bar, fixed at top</td></tr>
    <tr><td>Poisson's ratio</td><td class="num">μ = −ε<sub>lat</sub>/ε<sub>long</sub></td><td>Uniaxial stress, isotropic material</td></tr>
    <tr><td>Volumetric strain</td><td class="num">e = ε(1 − 2μ)</td><td>Uniaxial loading, small strain</td></tr>
    <tr><td>Shear modulus</td><td class="num">G = E/2(1 + μ)</td><td>Isotropic elastic material</td></tr>
    <tr><td>Bulk modulus</td><td class="num">K = E/3(1 − 2μ)</td><td>Isotropic elastic material</td></tr>
    <tr><td>Combined constant</td><td class="num">E = 9KG/(3K + G)</td><td>Any two constants determine the third</td></tr>
    <tr><td>Strain energy</td><td class="num">U = P²L/2AE = σ²V/2E</td><td>Linear elastic axial loading</td></tr>
    <tr><td>Modulus of resilience</td><td class="num">u<sub>r</sub> = σ<sub>y</sub>²/2E</td><td>Energy density at yield</td></tr>
    <tr><td>Thermal stress</td><td class="num">σ = EαΔT</td><td>Fully restrained bar; length cancels</td></tr>
  </tbody>
</table>
</div>

<h3>Shortcuts worth internalising</h3>
<ul>
  <li><strong>Scale by geometry.</strong> For the same load, δ ∝ L/d². A bar twice as long stretches twice as much; a bar twice as thick stretches one-quarter as much. Two rods of the same material and length: δ₁/δ₂ = (d₂/d₁)².</li>
  <li><strong>Parallel bars share load by stiffness.</strong> P₁/P₂ = A₁E₁/A₂E₂. If areas and materials are equal, the load splits equally.</li>
  <li><strong>Series bars share force.</strong> The same N passes through each; elongation adds: δ = Σ N Lᵢ/(AᵢEᵢ).</li>
  <li><strong>Temperature stress is length-independent.</strong> σ = EαΔT. The force, however, is P = σA, so a longer bar of the same section does not change σ but does increase the force only if the area is increased to keep the same stress (it is not automatic).</li>
  <li><strong>Unit triangle.</strong> 1 MPa = 1 N/mm² = 10⁶ N/m²; 1 GPa = 10³ MPa = 1 kN/mm². E<sub>steel</sub> = 200 GPa = 200 kN/mm² = 200 000 N/mm².</li>
  <li><strong>Check strain, not just stress.</strong> A stress of 200 MPa in steel is ε = 0.001; in aluminium it is ε = 0.00286. The same stress can mean very different deformation.</li>
  <li><strong>Strain energy from geometry.</strong> U = ½Pδ = ½kδ². If δ doubles, U quadruples.</li>
</ul>

<h3>Orders of magnitude to remember</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Material</th><th class="num">E (GPa)</th><th class="num">σ<sub>y</sub> (MPa)</th><th class="num">μ</th><th>Behaviour</th></tr></thead>
  <tbody>
    <tr><td>Mild steel</td><td class="num">200</td><td class="num">250</td><td class="num">0.30</td><td>Ductile, yield plateau</td></tr>
    <tr><td>High-strength steel</td><td class="num">200</td><td class="num">500–1000</td><td class="num">0.30</td><td>Ductile, no clear plateau</td></tr>
    <tr><td>Concrete (M30)</td><td class="num">25–30</td><td class="num">30 (cube)</td><td class="num">0.15–0.20</td><td>Quasi-brittle, creep</td></tr>
    <tr><td>Aluminium</td><td class="num">70</td><td class="num">150–300</td><td class="num">0.33</td><td>Ductile, low stiffness</td></tr>
    <tr><td>Timber (along grain)</td><td class="num">10–14</td><td class="num">30–60</td><td class="num">0.3–0.4</td><td>Anisotropic</td></tr>
    <tr><td>Rubber</td><td class="num">0.01–0.1</td><td class="num">5–25</td><td class="num">0.49–0.50</td><td>Hyperelastic, incompressible</td></tr>
  </tbody>
</table>
</div>
`
},

{
  id: "mistakes",
  title: "Common Mistakes",
  sub: "The errors that cost marks in examinations and, in practice, cost far more than marks.",
  html: String.raw`
<p>Most errors in this topic are not conceptual; they are failures of discipline. Each item below states the mistake, the reason it happens, and the correction.</p>

<h3>1. Using diameter where radius belongs</h3>
<p><strong>Wrong:</strong> A = πd² (or πr² with r = d). <strong>Right:</strong> A = πd²/4. The error is a factor of 4 — large enough to turn a safe member into an unsafe one. Sanity check: a 20 mm bar has an area of about 314 mm², not 1257 mm².</p>

<h3>2. Mixing millimetres and metres</h3>
<p>A load of 50 kN, an area of 314 mm² and a length of 2.5 m cannot be substituted directly into δ = PL/AE without choosing a consistent system. Work in N and mm (E = 200 000 N/mm²), then the answer is in mm. Alternatively use N and m (E = 200 × 10⁹ N/m²) and get metres. Check the order of magnitude: a 2.5 m steel rod under 50 kN stretches about 2 mm, not 2 m.</p>

<h3>3. Treating stress as strength</h3>
<p>A stress of 150 MPa is neither safe nor unsafe until it is compared with a limit. Concrete at 150 MPa is failing; steel at 150 MPa is comfortable. Always state the comparison: σ/σ<sub>allow</sub> or σ/σ<sub>y</sub>. Similarly, a high E does not mean a strong material; it means a stiff one.</p>

<h3>4. Applying P/A to a composite section</h3>
<p>If a load is applied to a steel core and a concrete sleeve simultaneously, dividing the total load by the total area gives a meaningless average stress. The two materials have different stiffness, so they carry different shares. Use compatibility (equal strain) and equilibrium. The average-stress error can be 50% or more.</p>

<h3>5. Forgetting that free thermal expansion causes no stress</h3>
<p>A bar heated while free to expand develops strain but zero stress. Students often apply σ = EαΔT to an unrestrained bar. The formula applies only when expansion is prevented — fully or partially. Always draw the compatibility statement: free movement minus elastic movement equals actual movement.</p>

<h3>6. Misusing Poisson's ratio</h3>
<p>Lateral strain is <em>opposite</em> in sign to axial strain, so Δd = −μεd. Dropping the minus sign gives a diameter increase under tension, which is physically wrong for ordinary materials. Also, μ applies to the elastic range only; near yield, volume changes become plastic and the Poisson effect is no longer reversible.</p>

<h3>7. Ignoring the difference between engineering and true stress</h3>
<p>Engineering stress uses the original area and falls after necking; true stress uses the instantaneous area and continues to rise. For design, engineering values are used. For failure analysis of a necked specimen, using engineering stress underestimates the local stress by a large factor.</p>

<h3>8. Assuming uniform stress near a connection</h3>
<p>At a bolted or welded connection, stress concentrates around the holes and the load path is complex. The average P/A may be low while the local stress at a hole is two or three times higher. Use stress-concentration factors and check bearing and tear-out separately. Saint-Venant's principle tells you the disturbance decays, but only at a distance.</p>

<h3>9. Forgetting stability in compression</h3>
<p>A short concrete cube fails by crushing; a long, slender steel strut may buckle at a stress far below yield. The simple stress formula says nothing about buckling. Before applying σ = P/A to a compression member, check its slenderness. This is the subject of Module 15, but the warning belongs here.</p>

<h3>10. Rounding too early</h3>
<p>Carrying 159.15 MPa through a calculation and rounding it to 160 MPa at each step can produce a 3% error by the end. Keep full precision in intermediate steps and round only the final answer — and state the number of significant figures appropriate to the input data.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">A five-second self-check</b>
    <p>Before writing any answer, ask: (1) Are units consistent? (2) Is the stress below the proportional limit? (3) Is the member in tension or compression? (4) Is the load axial and centroidal? (5) Is the answer the right order of magnitude? Five questions catch most errors before the examiner does.</p>
  </div>
</div>
`
}
);
