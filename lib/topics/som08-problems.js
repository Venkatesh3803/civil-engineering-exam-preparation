/* ============================================================
   TOPIC som-08 — Part 2: sections 6–10
   Bridge to deflections and machine design, nine solved
   problems, applications, formula summary, common mistakes.
   ============================================================ */

window.SOM08.sections.push(
{
  id: "gateway",
  title: "Where This Leads — Flexibility as a Design Variable",
  sub: "Springs invert the usual brief: deflection is the product, and stiffness becomes a tuned parameter.",
  html: String.raw`
<p>Every previous module treated deflection as a by-product to be limited. Springs make it the deliverable — and the torsion/coil formulas become tuning knobs (k, δ, stored energy) rather than mere checks.</p>

<h3>1. Vibration isolation and dynamics</h3>
<p>A spring mount's rate sets the natural frequency f = (1/2π)√(k/m). Isolation improves when the forcing frequency is well above f — so k is <em>chosen low</em> deliberately, the opposite of beam design. The same k = Gd⁴/(8D³n) governs; only the objective changes.</p>

<h3>2. Deflections of beams — Module 09 (§ next)</h3>
<p>Module 09 integrates κ = M/(EI) into slopes and deflections. A leaf spring is a beam whose deflection is the point (A1/C2 here): the cantilever/elliptic formulas are Module 09's methods in miniature, before the general theory.</p>

<h3>3. Fatigue of springs</h3>
<p>Cyclic springs fail by fatigue at the inner fibre where Wahl stress peaks. Mean-plus-alternating stress corrections (Goodman diagrams for springs, shigley factors) build directly on τmax = K·8PD/(πd³) from Section 3.</p>

<h3>4. Machine design beyond this syllabus</h3>
<p>Surge (resonant coil vibration), buckling of long springs, relaxation at temperature, and solid-height/binding checks complete professional spring design. The syllabus core — rate, Wahl stress, combinations, leaf bending — is the foundation all of them stand on.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Next module</b>
    <p><strong>Module 09 — Deflections of Beams</strong> integrates EI y″ = M (Topic 05's curvature) by double integration and Macaulay's method, with moment-area theorems and standard-case tables. The leaf-spring cantilever of this module becomes its first worked shape.</p>
  </div>
</div>
`
},

{
  id: "problems",
  title: "Solved Numerical Problems",
  sub: "Nine problems in four tiers — rate/stress basics, wire sizing, deflection-target design, combinations, torsion and leaf springs, energy design — with G = 79 GPa (steel) throughout unless stated.",
  html: String.raw`
<p>Work each problem on paper before opening the solution. In every case write k = Gd⁴/(8D³n) and τmax = K·8PD/(πd³) with C = D/d, and state G used. Loads P in N, dimensions in mm, k in N/mm, τ in MPa.</p>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 1</span><span class="pt">Rate, deflection and Wahl stress of a compression spring</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Wire / coil</span><span class="v">d = 6 mm, D = 48 mm</span></div>
      <div><span class="k">Active coils</span><span class="v">n = 8</span></div>
      <div><span class="k">Load</span><span class="v">P = 500 N</span></div>
    </div>
    <p><strong>Required:</strong> index C, rate k, deflection δ, uncorrected and Wahl-corrected stress.</p>
    <details class="sol" open>
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Index: \(C=D/d=48/6=\) <strong>8</strong>; Wahl factor \(K=(4\cdot8-1)/(4\cdot8-4)+0.615/8=31/28+0.077=\) <strong>1.184</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Rate:
          <div class="math-block">\[ k=\frac{Gd^4}{8D^3n}=\frac{79\,000(6^4)}{8(48)^3(8)}=\frac{1.024\times10^8}{7.08\times10^6}=\mathbf{14.5\ N/mm} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Deflection: \(\delta=P/k=500/14.47=\) <strong>34.6 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Stress: uncorrected \(\tau=8PD/(\pi d^3)=8(500)(48)/(\pi\cdot216)=\) <strong>283 MPa</strong>; corrected \(\tau_{\max}=K\tau=1.184(283)=\) <strong>335 MPa</strong> at the inner fibre.</div></div>
        <div class="answer"><span class="al">Answer</span> C = <b>8</b>, k = <b>14.5 N/mm</b>, δ = <b>34.6 mm</b>, τmax = <b>335 MPa</b> (Wahl) vs 283 MPa uncorrected.
          <div class="interpret">Skipping Wahl understates the peak stress by 18% — the difference between pass and fail in a stress-limited design. Note the softness: 500 N producing 35 mm is exactly what a return/isolation spring should do, achieved with just 6 mm wire through the d⁴ lever in reverse.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 2</span><span class="pt">Wire sizing from allowable stress (index chosen first)</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Load</span><span class="v">P = 2000 N</span></div>
      <div><span class="k">Chosen index</span><span class="v">C = 6</span></div>
      <div><span class="k">τallow</span><span class="v">400 MPa (Wahl-corrected basis)</span></div>
    </div>
    <p><strong>Required:</strong> the wire diameter; adopt up and verify.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Wahl at C = 6: \(K=(23)/(20)+0.615/6=\) <strong>1.253</strong>. With D = Cd, τ = K·8PC/(πd²), so
          <div class="math-block">\[ d=\sqrt{\frac{8PCK}{\pi\tau_{\text{allow}}}}=\sqrt{\frac{8(2000)(6)(1.253)}{\pi(400)}}=\sqrt{95.7}=\mathbf{9.78\ mm} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Adopt <strong>d = 10 mm</strong>, D = 60 mm: \(\tau_{\max}=1.253(8)(2000)(60)/(\pi\cdot10^3)=\) <strong>383 MPa ≤ 400 ✓</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> dreq = <b>9.78 mm</b>; adopt <b>⌀10 mm wire, D = 60 mm</b> (τmax = 383 MPa).
          <div class="interpret">Choosing C first collapses the design: stress then gives d directly (since D = Cd eliminates D). Coil count n is chosen afterwards from the required rate/deflection — the sequence of Section 5. Adopting up and re-verifying is mandatory, not cosmetic.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 3</span><span class="pt">Stiffer spring — rate and stress at 1 kN</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Wire / coil</span><span class="v">d = 10 mm, D = 80 mm</span></div>
      <div><span class="k">Active coils</span><span class="v">n = 10</span></div>
      <div><span class="k">Load</span><span class="v">P = 1000 N</span></div>
    </div>
    <p><strong>Required:</strong> k, δ and τmax (Wahl).</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(k=79\,000(10^4)/[8(80)^3(10)]=7.90\times10^8/4.096\times10^7=\) <strong>19.3 N/mm</strong>; \(\delta=1000/19.29=\) <strong>51.8 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Index C = 80/10 = 8, K = 1.184. \(\tau=1.184(8)(1000)(80)/(\pi\cdot10^3)=1.184(203.7)=\) <strong>241 MPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> k = <b>19.3 N/mm</b>, δ = <b>51.8 mm</b> at 1 kN, τmax = <b>241 MPa</b>.
          <div class="interpret">Compare Basic 1: wire 6→10 mm (×1.67) and coils 8→10, yet rate rises only 14.5→19.3 N/mm because D also grew 48→80 (D³ in the denominator). The exponents arbitrate: d⁴ fights D³n. Designers grow d and shrink D/n together — never one blindly.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 1</span><span class="pt">Design for a target deflection</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Load / deflection</span><span class="v">P = 800 N, δ = 25 mm</span></div>
      <div><span class="k">Index / τallow</span><span class="v">C = 7, τallow = 450 MPa</span></div>
    </div>
    <p><strong>Required:</strong> wire d, mean D and active coils n; adopt practical sizes and verify both stress and deflection.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Required rate \(k=P/\delta=800/25=\) <strong>32 N/mm</strong>. Wahl at C = 7: \(K=(27)/(24)+0.615/7=\) <strong>1.213</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Wire from stress: \(d=\sqrt{8PCK/(\pi\tau)}=\sqrt{8(800)(7)(1.213)/(\pi\cdot450)}=\sqrt{38.4}=\) <strong>6.20 mm</strong>; D = 7 × 6.20 = <strong>43.4 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Coils from rate: \(n=Gd^4/(8D^3k)=79\,000(6.20)^4/[8(43.4)^3(32)]=\) <strong>5.58 active coils</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Adopt <strong>d = 6.5 mm, D = 45.5 mm, n = 6</strong>: \(k=79\,000(6.5)^4/[8(45.5)^3(6)]=31.2\) N/mm; \(\delta=800/31.2=\) <strong>25.6 mm</strong> (≈ target); \(\tau_{\max}=1.213(8)(800)(45.5)/(\pi6.5^3)=\) <strong>409 MPa ≤ 450 ✓</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> Adopt <b>d = 6.5 mm, D = 45.5 mm, n = 6 active coils</b>: k = 31.2 N/mm, δ = 25.6 mm at 800 N, τmax = 409 MPa.
          <div class="interpret">The full design sequence in one problem: rate target → C → wire from Wahl stress → D → coils from rate → round up and re-verify <em>both</em> criteria. Rounding changed δ by only 2.6% while buying stress margin — the iterate-and-verify habit professional design depends on.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 2</span><span class="pt">Series and parallel spring combinations</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Spring A</span><span class="v">k₁ = 20 N/mm</span></div>
      <div><span class="k">Spring B</span><span class="v">k₂ = 30 N/mm</span></div>
      <div><span class="k">Load</span><span class="v">P = 600 N</span></div>
    </div>
    <p><strong>Required:</strong> equivalent rate and deflections (and force split) for series and parallel.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div><strong>Series:</strong> \(1/k=1/20+1/30=0.0833\Rightarrow k=\) <strong>12.0 N/mm</strong>. Each carries 600 N: \(\delta_1=600/20=30\) mm, \(\delta_2=600/30=20\) mm, total <strong>50 mm</strong> (= 600/12 ✓).</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div><strong>Parallel:</strong> \(k=20+30=\) <strong>50 N/mm</strong>. Common deflection \(\delta=600/50=\) <strong>12 mm</strong>; forces split by rate: \(P_1=20(12)=\) <strong>240 N</strong>, \(P_2=30(12)=\) <strong>360 N</strong> (sum 600 ✓).</div></div>
        <div class="answer"><span class="al">Answer</span> Series: k = <b>12.0 N/mm</b>, δ = <b>50 mm</b> (30 + 20). Parallel: k = <b>50 N/mm</b>, δ = <b>12 mm</b>, forces <b>240/360 N</b>.
          <div class="interpret">Series is softer than its softest member (12 &lt; 20) — use it for travel and isolation. Parallel is stiffer than its stiffest (50 &gt; 30) with load shared by stiffness — use it for compact force. The fourfold difference in deflection here (50 vs 12 mm) is why arrangement is a design decision, not an afterthought.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 1</span><span class="pt">Leaf spring as a cantilever</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Leaf</span><span class="v">b = 100 mm, t = 10 mm, L = 600 mm</span></div>
      <div><span class="k">End load</span><span class="v">W = 500 N</span></div>
      <div><span class="k">Material</span><span class="v">Steel, E = 200 GPa</span></div>
    </div>
    <p><strong>Required:</strong> I, end deflection and maximum bending stress; comment on the deflection size.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>\(I=bt^3/12=100(10)^3/12=\) <strong>8333 mm⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Deflection:
          <div class="math-block">\[ \delta=\frac{WL^3}{3EI}=\frac{500(600)^3}{3(200\,000)(8333)}=\mathbf{21.6\ mm} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Maximum stress (at the fixed end): \(\sigma=6WL/(bt^2)=6(500)(600)/(100\times100)=\) <strong>180 MPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> I = <b>8333 mm⁴</b>, δ = <b>21.6 mm</b>, σmax = <b>180 MPa</b> at the built-in end.
          <div class="interpret">A leaf spring is a beam deliberately too flexible to be a structure: 22 mm of travel at 180 MPa (within spring-steel limits) is the <em>point</em>. Note both formulas are Module 05 flexure (δ here is the cantilever special case Module 09 generalises) — leaf design is beam design with deflection as the deliverable.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 2</span><span class="pt">Torsion spring — rate, moment and corrected stress</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Wire / coil</span><span class="v">d = 3 mm, D = 24 mm, n = 30 active coils</span></div>
      <div><span class="k">Twist</span><span class="v">φ = 90°</span></div>
      <div><span class="k">Material</span><span class="v">Steel, G = 79 GPa</span></div>
    </div>
    <p><strong>Required:</strong> torsional rate, moment at 90°, and maximum wire stress (inner Wahl factor).</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Rate:
          <div class="math-block">\[ k_t=\frac{Gd^4}{64Dn}=\frac{79\,000(81)}{64(24)(30)}=\mathbf{139\ N\cdot mm/rad} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Moment at \(\phi=90^\circ=1.571\) rad: \(M=k_t\phi=139(1.571)=\) <strong>218 N·mm (0.218 N·m)</strong>. Check by \(\phi=64MDn/(Gd^4)\) ✓.</div></div>
        <div class="sl">Step 3</div><div>Index C = 24/3 = 8, Kᵢ = 1.184. \(\tau=K_i(8MD/(\pi d^3))=1.184(8)(218)(24)/(\pi\cdot27)=\) <strong>585 MPa</strong> at the inner fibre (uncorrected 494 MPa).</div></div>
        <div class="answer"><span class="al">Answer</span> Rate <b>139 N·mm/rad</b>; M(90°) = <b>0.218 N·m</b>; τmax = <b>585 MPa</b> (Wahl inner-fibre).
          <div class="interpret">Small torsion moments are normal: the wire is only 3 mm, and stress — not moment — is the scarce resource (585 MPa in hardened spring steel is workable). Note the rate uses 64Dn (torsion-spring form), not the axial 8D³n: same wire, different loading path, different formula. Mixing them is a planted trap.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 1</span><span class="pt">Energy-storage spring design</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Duty</span><span class="v">Store U = 2.0 J at P = 100 N (linear spring)</span></div>
      <div><span class="k">Index / τallow</span><span class="v">C = 8, τallow = 500 MPa</span></div>
    </div>
    <p><strong>Required:</strong> working deflection and rate; wire and coil sizes; active coils; verify energy, stress and deflection with adopted sizes.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Energy: \(U=P\delta/2\Rightarrow\delta=2U/P=4000/100=\) <strong>40 mm</strong>; \(k=P/\delta=\) <strong>2.50 N/mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>K(8) = 1.184. Wire: \(d=\sqrt{8PCK/(\pi\tau)}=\sqrt{8(100)(8)(1.184)/(\pi\cdot500)}=\sqrt{4.82}=\) <strong>2.20 mm</strong>; D = 8 × 2.20 = <strong>17.6 mm</strong>.</div></div>
        <div class="sl">Step 3</div><div>Coils: \(n=Gd^4/(8D^3k)=79\,000(2.20)^4/[8(17.6)^3(2.5)]=\) <strong>16.9</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Adopt <strong>d = 2.5 mm, D = 20 mm, n = 19</strong>: \(k=79\,000(2.5)^4/[8(20)^3(19)]=2.54\) N/mm; \(\delta=100/2.54=\) <strong>39.4 mm</strong>; \(\tau_{\max}=1.184(8)(100)(20)/(\pi\cdot2.5^3)=\) <strong>386 MPa ≤ 500 ✓</strong>; \(U=P\delta/2=1.97\) J ≈ 2.0 J ✓.</div></div>
        <div class="answer"><span class="al">Answer</span> δ = <b>40 mm</b>, k = <b>2.50 N/mm</b>; adopt <b>d = 2.5 mm, D = 20 mm, n = 19</b> (δ = 39.4 mm, τ = 386 MPa, U = 1.97 J).
          <div class="interpret">Energy design inverts the usual order: U and P fix δ and k <em>before</em> any geometry, then stress sizes the wire and rate counts the coils. All three adopted checks (energy, stress, deflection) close within 3% — the multi-constraint verification professional spring sizing demands.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 2</span><span class="pt">Semi-elliptic leaf spring (parallel-leaf idealisation)</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Span / load</span><span class="v">2L = 1200 mm (L = 600 half-span), P = 8.0 kN at centre</span></div>
      <div><span class="k">Leaves</span><span class="v">n = 6, b = 100 mm, t = 12 mm (parallel-leaf idealisation)</span></div>
      <div><span class="k">Material</span><span class="v">Spring steel, E = 200 GPa</span></div>
    </div>
    <p><strong>Required:</strong> centre moment, Ztotal, σmax, total I and centre deflection.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sl">Step 1</div><div>Centre moment (simply supported, centre load): \(M_c=P(2L)/4=8000(1200)/4=\) <strong>2.40 × 10⁶ N·mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Combined modulus: \(Z=nbt^2/6=6(100)(144)/6=\) <strong>14 400 mm³</strong>; \(\sigma_{\max}=M_c/Z=2.40\times10^6/14\,400=\) <strong>167 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Per-leaf \(I_1=bt^3/12=14\,400\) mm⁴; total \(I=86\,400\) mm⁴. Centre deflection (two cantilevers, P/2 each over L = 600):
          <div class="math-block">\[ \delta=\frac{(P/2)L^3}{3EI}=\frac{4000(600)^3}{3(200\,000)(86\,400)}=\mathbf{16.7\ mm} \]</div></div></div>
        <div class="answer"><span class="al">Answer</span> Mc = <b>2.40 × 10⁶ N·mm</b>; σmax = <b>167 MPa</b>; δcentre = <b>16.7 mm</b> (parallel-leaf idealisation).
          <div class="interpret">Real graduated leaves taper the stack so every leaf reaches σmax simultaneously (uniform strength), deflecting slightly more than this parallel-leaf estimate — the idealisation is stated so the number is honest. Orientation: with eyes supported and load at the centre clamp the beam sags — top fibres in compression, lower fibres in tension; under-slung mountings swap the signs, magnitudes unchanged.</div>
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
  sub: "Isolation mounts, valves, suspensions, pipe supports — flexibility specified, not tolerated.",
  html: String.raw`
<p>Springs appear wherever controlled movement is the function. The design variable in each case is rate k (or its torsion/leaf equivalents):</p>

<h3>1. Vibration-isolation mounts (pumps, fans, DG sets)</h3>
<p>Mount rate sets the isolation frequency f = (1/2π)√(k/m): choose k so f sits at ≈1/3 to 1/4 of the forcing frequency. Softness is the specification — Advanced/energy-style sizing with generous deflection, then buckling guidance for tall springs.</p>

<h3>2. Pressure-relief and check valves</h3>
<p>Spring preload sets cracking pressure; rate sets lift vs pressure rise. Wire sized by Wahl stress (Basic 1 pattern), coils by required lift = δ.</p>

<h3>3. Vehicle and trailer suspensions (leaf springs)</h3>
<p>Semi-elliptic packs (Competitive 2) carry axle load with inter-leaf friction providing damping. Eye-to-eye span, leaf count/thickness and camber (initial curvature) are the design variables; stress is checked at the centre master leaf.</p>

<h3>4. Pipe supports and expansion loops</h3>
<p>Spring hangers carry pipe weight while allowing thermal growth: variable springs (rate per Intermediate 2 parallel/series thinking) keep load variation within ±25% over travel.</p>

<h3>5. Counterbalances and return mechanisms</h3>
<p>Torsion springs (Advanced 2) balance gate leaves, lift lids and return clutch pedals with a near-linear torque–angle law k_t = Gd⁴/(64Dn).</p>

<h3>6. Recoil and impact absorbers</h3>
<p>Energy capacity U = Pδ/2 (Competitive 1) sizes buffer springs in buffers, lifts and seismic restraints: work to be absorbed divided by allowable force gives the deflection, hence the rate.</p>

<h3>7. Precision instruments and governors</h3>
<p>Fine-wire springs (d ≈ 2–3 mm, many coils) give very low rates for balances and flyball governors — the d⁴ lever used in reverse for sensitivity.</p>

<h3>8. Expansion-joint and bearing centring springs</h3>
<p>Bridge bearings and pipeline anchors use spring packs to centre movement and limit force transfer — rate chosen so thermal force stays within anchor capacity (the Topic 02 thermal-stress companion).</p>

<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">The design habit for this module</b>
    <p>C first (4–12), wire from Wahl stress, coils from rate/deflection, then verify τ, δ, solid length and buckling. Series = travel, parallel = force. Axial k uses 8D³n; torsion rate uses 64Dn — never swap them.</p>
  </div>
</div>
`
},

{
  id: "formulas",
  title: "Important Formulas & Shortcuts",
  sub: "Rate, Wahl stress, combinations, torsion-spring rate and leaf cantilevers on one sheet.",
  html: String.raw`
<h3>Helical compression/extension springs</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Formula</th><th>Conditions / notes</th></tr></thead>
  <tbody>
    <tr><td>Spring rate</td><td class="num">k = Gd⁴/(8D³n)</td><td>n = active coils; δ = P/k</td></tr>
    <tr><td>Wire stress (Wahl)</td><td class="num">τmax = K·8PD/(πd³)</td><td>K = (4C−1)/(4C−4) + 0.615/C, C = D/d</td></tr>
    <tr><td>Uncorrected stress</td><td class="num">τ = 8PD/(πd³)</td><td>Wire surface, straight-wire torsion</td></tr>
    <tr><td>Design wire size</td><td class="num">d = √(8PCK/(πτallow))</td><td>With D = Cd chosen first (C ≈ 4–12)</td></tr>
    <tr><td>Coils from rate</td><td class="num">n = Gd⁴/(8D³k)</td><td>Round, then re-verify δ and τ</td></tr>
    <tr><td>Stored energy</td><td class="num">U = Pδ/2 = P²/(2k)</td><td>Linear spring, from zero load</td></tr>
    <tr><td>Solid length</td><td class="num">Ls ≈ nₜ·d</td><td>Keep working deflection &lt; Lf − Ls</td></tr>
  </tbody>
</table>
</div>

<h3>Combinations, torsion springs, leaves</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Case</th><th>Result</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Series</td><td class="num">1/k = Σ 1/ki</td><td>Same force; deflections add; softer</td></tr>
    <tr><td>Parallel</td><td class="num">k = Σ ki</td><td>Same deflection; forces split by ki</td></tr>
    <tr><td>Torsion spring rate</td><td class="num">kₜ = Gd⁴/(64Dn) N·mm/rad</td><td>φ = 64MDn/(Gd⁴); M = kₜ·φ</td></tr>
    <tr><td>Torsion spring stress</td><td class="num">τmax = Kᵢ·8MD/(πd³)</td><td>Kᵢ = Wahl inner factor at C = D/d</td></tr>
    <tr><td>Leaf as cantilever</td><td class="num">δ = WL³/(3EI), σ = 6WL/(bt²)</td><td>Single leaf building block</td></tr>
    <tr><td>Semi-elliptic (parallel leaves)</td><td class="num">σ = 6Mc/(nbt²), δ = PL³/(6EIₜ)</td><td>L = half-span; state idealisation</td></tr>
  </tbody>
</table>
</div>

<h3>Shortcuts and sanity checks</h3>
<ul>
  <li><strong>Fourth-power lever:</strong> k ∝ d⁴ — wire size dominates rate; D³n fine-tunes.</li>
  <li><strong>Wahl values:</strong> K ≈ 1.40 (C4), 1.25 (C6), 1.18 (C8), 1.12 (C12). Omitting K understates τ by 12–40%.</li>
  <li><strong>Units:</strong> G in MPa (N/mm²), mm throughout → k in N/mm, τ in MPa. δ from P(N)/k(N/mm) in mm.</li>
  <li><strong>Active vs total coils:</strong> rate uses nₐ; solid length uses nₜ (≈ nₐ + 2 squared-ground).</li>
  <li><strong>Series softer than softest; parallel stiffer than stiffest</strong> — sanity-check every combination answer against this.</li>
  <li><strong>Energy:</strong> U = Pδ/2 links force and travel for absorber sizing (Competitive 1 pattern).</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Two formulas, one wire</b>
    <p>Axial springs: k = Gd⁴/(8D³n). Torsion springs: kt = Gd⁴/(64Dn). Same wire, different kinematics (axial deflection vs leg rotation). Examinations swap them deliberately — name the loading path before choosing.</p>
  </div>
</div>
`
},

{
  id: "mistakes",
  title: "Common Mistakes",
  sub: "Exponent slips, missing Wahl factor, active/total coil confusion, combination inversions.",
  html: String.raw`
<p>Spring calculations are formula-dense; the errors are correspondingly mechanical. Each item names the trap and the correction.</p>

<h3>1. Exponent slips in k = Gd⁴/(8D³n)</h3>
<p><strong>Wrong:</strong> d² or D² in the rate. <strong>Right:</strong> fourth power on wire d, cube on coil D, first power on n. Dimension-check: Gd⁴/(D³n) must reduce to force/length.</p>

<h3>2. Skipping the Wahl factor</h3>
<p>Uncorrected τ = 8PD/(πd³) understates the inner-fibre peak by K (1.12–1.40 in the practical C range). <strong>Right:</strong> always multiply by K(C); designs are checked on τmax, not τ.</p>

<h3>3. Active vs total coils swapped</h3>
<p>Rate uses active coils nₐ; solid length uses total coils nₜ (≈ nₐ + 2 squared-ground). <strong>Right:</strong> label both on the sketch before computing either k or Ls.</p>

<h3>4. Axial rate used for a torsion spring (or vice versa)</h3>
<p>Axial: Gd⁴/(8D³n). Torsion: Gd⁴/(64Dn) N·mm/rad. The formulas differ by geometry (8D³ vs 64D). <strong>Right:</strong> name the loading path first.</p>

<h3>5. Design rounded down</h3>
<p>dreq = 9.78 mm adopted as 9 mm exceeds τallow silently. <strong>Right:</strong> round wire/coils up, then re-verify τ <em>and</em> δ with adopted sizes.</p>

<h3>6. Series/parallel inverted</h3>
<p>Series: compliances add (1/k = Σ1/ki, softer than softest). Parallel: rates add (k = Σki). <strong>Right:</strong> sanity-bound the answer: series k &lt; min(ki); parallel k &gt; max(ki).</p>

<h3>7. Coil bind ignored</h3>
<p>Deflection that drives coils to solid (Lf − δ &lt; Ls ≈ nₜd) spikes stress and destroys the spring. <strong>Right:</strong> check minimum working length against solid length with margin.</p>

<h3>8. Index C outside the practical band — unremarked</h3>
<p>C &lt; 4: coiling damage and K &gt; 1.4. C &gt; 12: tangling, buckling. <strong>Right:</strong> choose C ∈ [4,12] (≈6–8 preferred) before sizing wire.</p>

<h3>9. Units: G in GPa with mm geometry</h3>
<p>G = 79 GPa = 79 000 MPa. Feeding 79 with mm⁴ geometry understates k by 1000×. <strong>Right:</strong> G in N/mm² whenever lengths are in mm.</p>

<h3>10. Leaf-spring formulas borrowed from coil springs</h3>
<p>Leaves bend (Module 05 cantilever), coils twist (Module 07). <strong>Right:</strong> δ = WL³/(3EI), σ = 6WL/(bt²) for leaves; k = Gd⁴/(8D³n) only for helices.</p>

<h3>11. Buckling of long compression springs overlooked</h3>
<p>Slender unguided springs (large Lf/D) bow sideways well below τallow. <strong>Right:</strong> check slenderness or specify a guide rod/seat for production designs.</p>

<h3>12. φ for torsion springs fed in degrees</h3>
<p>φ = 64MDn/(Gd⁴) returns radians. A 90° twist must enter as 1.571 rad. <strong>Right:</strong> convert degrees → radians before multiplying by rate.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">A five-second self-check</b>
    <p>(1) d⁴/D³n exponents right? (2) Wahl K applied? (3) nₐ for rate, nₜ for length? (4) Axial vs torsion formula matched to load path? (5) Solid-length clearance? Five questions catch almost every spring error.</p>
  </div>
</div>
`
}
);
