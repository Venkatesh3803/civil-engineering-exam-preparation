/* ============================================================
   TOPIC som-02 — Part 2: sections 7–11
   Bridge to bending, nine solved problems, applications,
   formula summary and common mistakes.
   ============================================================ */

window.SOM02.sections.push(
{
  id: "gateway",
  title: "Where This Leads — From Axial Force to Bending",
  sub: "The equilibrium–compatibility habit you have just built is the engine of the rest of structural mechanics.",
  html: String.raw`
<p>The two ideas in this module — members sharing deformation, and restrained movement — are not a side branch of Strength of Materials. They are the template for almost everything that follows.</p>

<h3>1. The transformed section becomes the bending formula</h3>
<p>In a reinforced-concrete beam, plane sections remain plane and the strain varies linearly with depth. Steel and concrete at the same depth share a strain, so their stresses are in the ratio of their moduli. Replacing steel by m times its area gives a transformed section; the neutral axis is found from the first moment of area, and the bending stress follows from <em>M/I = σ/y</em>. Module 05 develops this in full — but the modular-ratio idea is already complete.</p>

<h3>2. Compatibility becomes the deflection equation</h3>
<p>When a beam bends, the curvature at every section must be consistent with the deflected shape. That is a compatibility statement, just as δ₁ = δ₂ was here. Module 09 turns it into the differential equation EI y″ = M and its integrated forms.</p>

<h3>3. Indeterminacy becomes the classical methods</h3>
<p>A compound bar is statically indeterminate to the first degree: equilibrium gives one equation and compatibility supplies the second. A continuous beam, a portal frame, a two-hinged arch — all are indeterminate for exactly the same reason. The force method, slope-deflection, moment distribution and matrix stiffness methods are systematic ways of writing many compatibility equations at once.</p>

<h3>4. Thermal stress becomes a design load</h3>
<p>Temperature is a load case in every code. Bridge bearings, expansion joints, rail stress-free temperature, pipe anchors, mass-concrete cooling and chimney linings are all designed with the equations of this module. The number may look small — 84 MPa for a 35 °C steel swing — but it acts on large areas and can govern the member.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Next module</b>
    <p><strong>Module 03 — Shear Force &amp; Bending Moment Diagrams</strong> moves from a single axial force to transverse loads. You will learn the sign conventions, the relations w = dV/dx and V = dM/dx, and how to draw the diagrams for point loads, uniformly distributed loads and applied moments. The equilibrium discipline you have practised here is the foundation.</p>
  </div>
</div>
`
},

{
  id: "problems",
  title: "Solved Numerical Problems",
  sub: "Nine problems in four tiers — basic, intermediate, advanced and competitive — each with units, assumptions and interpretation.",
  html: String.raw`
<p>Work each problem on paper before opening the solution. In every case, write the two governing statements first: equilibrium and compatibility. The arithmetic is the easy part; the equations are where the marks are.</p>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 1</span><span class="pt">Stresses in a reinforced-concrete column</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Section</span><span class="v">400 × 400 mm</span></div>
      <div><span class="k">Reinforcement</span><span class="v">8 bars, 20 mm diameter</span></div>
      <div><span class="k">Load</span><span class="v">1500 kN (compression)</span></div>
      <div><span class="k">E<sub>s</sub></span><span class="v">200 GPa</span></div>
      <div><span class="k">E<sub>c</sub></span><span class="v">25 GPa</span></div>
    </div>
    <p><strong>Required:</strong> stresses in steel and concrete, and the share of load carried by each.</p>
    <details class="sol" open>
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>A<sub>s</sub> = 8 × π(20)²/4 = <strong>2513.3 mm²</strong>. A<sub>g</sub> = 400 × 400 = 160 000 mm², so A<sub>c</sub> = 160 000 − 2513.3 = <strong>157 486.7 mm²</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Modular ratio m = E<sub>s</sub>/E<sub>c</sub> = 200/25 = <strong>8</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Equivalent area: A<sub>eq</sub> = A<sub>c</sub> + mA<sub>s</sub> = 157 486.7 + 8(2513.3) = 157 486.7 + 20 106.4 = <strong>177 593.1 mm²</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>σ<sub>c</sub> = P/A<sub>eq</sub> = 1 500 000/177 593.1 = <strong>8.45 MPa</strong> (compression).</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>σ<sub>s</sub> = mσ<sub>c</sub> = 8 × 8.45 = <strong>67.6 MPa</strong> (compression).</div></div>
        <div class="sol-step"><div class="sl">Step 6</div><div>Load shares: P<sub>c</sub> = 8.45 × 157 486.7 = 1.330 × 10⁶ N = <strong>1330 kN</strong>; P<sub>s</sub> = 67.6 × 2513.3 = 0.170 × 10⁶ N = <strong>170 kN</strong>. Steel carries 11.3%, concrete 88.7%.</div></div>
        <div class="answer"><span class="al">Answer</span> σ<sub>c</sub> = <b>8.45 MPa</b>; σ<sub>s</sub> = <b>67.6 MPa</b>; steel carries <b>11.3%</b> of the load on <b>1.57%</b> of the area.
          <div class="interpret">Steel carries about seven times its area share because it is eight times stiffer. Note that both materials are in compression: the compatibility statement fixes the strain, and the modular ratio fixes the stress ratio. A common error is to divide 1500 kN by 160 000 mm² and report 9.38 MPa for both materials — that average is physically meaningless.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 2</span><span class="pt">Steel rod inside an aluminium tube</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Steel rod</span><span class="v">20 mm diameter</span></div>
      <div><span class="k">Aluminium tube</span><span class="v">40 mm OD, 22 mm ID</span></div>
      <div><span class="k">Load</span><span class="v">100 kN (compression)</span></div>
      <div><span class="k">E<sub>s</sub></span><span class="v">200 GPa</span></div>
      <div><span class="k">E<sub>al</sub></span><span class="v">70 GPa</span></div>
    </div>
    <p>The rod and tube are bonded at the ends and share the load. Find the stress in each and the load carried by each.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>A<sub>s</sub> = π(20)²/4 = <strong>314.16 mm²</strong>; A<sub>al</sub> = π(40² − 22²)/4 = π(1600 − 484)/4 = <strong>876.50 mm²</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Axial rigidities: A<sub>s</sub>E<sub>s</sub> = 314.16 × 200 000 = 62.83 × 10⁶ N; A<sub>al</sub>E<sub>al</sub> = 876.50 × 70 000 = 61.36 × 10⁶ N. Sum = 124.19 × 10⁶ N.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>σ<sub>s</sub> = P E<sub>s</sub>/ΣAE = 100 000 × 200 000/124.19 × 10⁶ = <strong>161.0 MPa</strong>; σ<sub>al</sub> = 100 000 × 70 000/124.19 × 10⁶ = <strong>56.4 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Loads: P<sub>s</sub> = 161.0 × 314.16 = <strong>50.6 kN</strong>; P<sub>al</sub> = 56.4 × 876.50 = <strong>49.4 kN</strong>. Total 100 kN ✓.</div></div>
        <div class="answer"><span class="al">Answer</span> σ<sub>s</sub> = <b>161.0 MPa</b>; σ<sub>al</sub> = <b>56.4 MPa</b>; the steel carries <b>50.6%</b> on <b>26.4%</b> of the area.
          <div class="interpret">The aluminium has 2.8 times the area but almost the same axial rigidity, because its modulus is only 35% of steel's. Consequently the load is shared almost equally — a striking demonstration that area alone does not determine load share. If the tube were made of steel, it would take about 74% of the load.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl basic">Basic 3</span><span class="pt">Thermal stress in a fully restrained rail</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Material</span><span class="v">Steel, E = 200 GPa</span></div>
      <div><span class="k">α</span><span class="v">12 × 10⁻⁶ /°C</span></div>
      <div><span class="k">Temperature rise</span><span class="v">35 °C</span></div>
      <div><span class="k">Rail area</span><span class="v">2000 mm²</span></div>
      <div><span class="k">Length</span><span class="v">50 m</span></div>
    </div>
    <p><strong>Required:</strong> the free expansion, the restrained stress, and the force in the rail if it is continuously welded and fully restrained.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Free expansion: δ<sub>T</sub> = αΔT L = 12 × 10⁻⁶ × 35 × 50 000 = <strong>21.0 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Fully restrained stress: σ = EαΔT = 200 000 × 12 × 10⁻⁶ × 35 = <strong>84 MPa</strong> compression.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Force: P = σA = 84 × 2000 = <strong>168 kN</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> δ<sub>T</sub> = <b>21.0 mm</b>; σ = <b>84 MPa</b>; P = <b>168 kN</b>.
          <div class="interpret">The length cancels from the stress: a 5 m specimen and a 500 m rail both develop 84 MPa for the same ΔT. The force, however, scales with area, which is why heavy rails generate large anchor forces. In practice the ballast and fastenings provide partial restraint, and the stress-free temperature is chosen so that the rail never reaches a dangerous tensile or compressive stress across the year.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 1</span><span class="pt">Tightening a steel bolt through an aluminium tube</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Steel bolt</span><span class="v">16 mm diameter, E = 200 GPa</span></div>
      <div><span class="k">Aluminium tube</span><span class="v">30 mm OD, 17 mm ID, E = 70 GPa</span></div>
      <div><span class="k">Length</span><span class="v">300 mm</span></div>
      <div><span class="k">Nut advance</span><span class="v">0.50 mm</span></div>
    </div>
    <p>The nut is tightened so that it advances 0.50 mm along the bolt. Find the tension in the bolt and the compression in the tube.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>A<sub>b</sub> = π(16)²/4 = <strong>201.06 mm²</strong>; A<sub>t</sub> = π(30² − 17²)/4 = π(900 − 289)/4 = <strong>479.88 mm²</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Let P be the bolt tension (equal to the tube compression). Compatibility: the bolt stretches and the tube shortens by amounts that together equal the nut advance:
          <div class="math-block">\[ \delta_b+\delta_t=0.50\ \text{mm} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Substitute δ = PL/AE:
          <div class="math-block">\[ PL\!\left(\frac{1}{A_bE_b}+\frac{1}{A_tE_t}\right)=0.50 \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Flexibility: 1/(201.06 × 200 000) + 1/(479.88 × 70 000) = 2.487 × 10⁻⁸ + 2.977 × 10⁻⁸ = 5.464 × 10⁻⁸ N⁻¹. With L = 300 mm, the coefficient is 1.639 × 10⁻⁵ mm/N.</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>P = 0.50/1.639 × 10⁻⁵ = <strong>30.5 kN</strong>. Then σ<sub>b</sub> = 30 500/201.06 = <strong>151.7 MPa</strong> (tension); σ<sub>t</sub> = 30 500/479.88 = <strong>63.6 MPa</strong> (compression).</div></div>
        <div class="answer"><span class="al">Answer</span> P = <b>30.5 kN</b>; bolt tension <b>151.7 MPa</b>; tube compression <b>63.6 MPa</b>.
          <div class="interpret">This is the mechanics of a bolted joint: the preload is set by the nut advance and shared according to stiffness. The bolt, being stiffer, develops the higher stress. If the bolt were tightened onto a soft gasket, the gasket would absorb most of the advance and the bolt preload would be much lower — which is why gasket joints need re-torquing.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl inter">Intermediate 2</span><span class="pt">Bonded steel and copper bars heated together</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Steel</span><span class="v">A = 500 mm², E = 200 GPa, α = 12 × 10⁻⁶/°C</span></div>
      <div><span class="k">Copper</span><span class="v">A = 800 mm², E = 100 GPa, α = 17 × 10⁻⁶/°C</span></div>
      <div><span class="k">Temperature rise</span><span class="v">50 °C</span></div>
      <div><span class="k">External load</span><span class="v">None</span></div>
    </div>
    <p>The bars are bonded along their length. Find the stress in each material.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Copper has the higher α, so it will be compressed; steel will be in tension. Let P be the compressive force in copper, equal to the tensile force in steel.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Compatibility of final lengths:
          <div class="math-block">\[ \alpha_s\Delta T+\frac{P}{A_sE_s}=\alpha_{cu}\Delta T-\frac{P}{A_{cu}E_{cu}} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Differential expansion: (17 − 12) × 10⁻⁶ × 50 = <strong>250 × 10⁻⁶</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Flexibility sum: 1/(500 × 200 000) + 1/(800 × 100 000) = 1.0 × 10⁻⁸ + 1.25 × 10⁻⁸ = <strong>2.25 × 10⁻⁸ N⁻¹</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>P = 250 × 10⁻⁶/2.25 × 10⁻⁸ = <strong>11.11 kN</strong>. σ<sub>s</sub> = 11 111/500 = <strong>22.2 MPa tension</strong>; σ<sub>cu</sub> = 11 111/800 = <strong>13.9 MPa compression</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> Steel <b>22.2 MPa (tension)</b>; copper <b>13.9 MPa (compression)</b>.
          <div class="interpret">Verify compatibility: copper free strain 850 × 10⁻⁶ minus 138.9 × 10⁻⁶ elastic = 711.1 × 10⁻⁶; steel free strain 600 × 10⁻⁶ plus 111.1 × 10⁻⁶ elastic = 711.1 × 10⁻⁶. Equal, as required. The stresses are self-equilibrating: 22.2 × 500 = 11.1 kN tension and 13.9 × 800 = 11.1 kN compression. No external load is needed to create them.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 1</span><span class="pt">Partial restraint — a bar with an end gap</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Length</span><span class="v">4.0 m</span></div>
      <div><span class="k">Gap at free end</span><span class="v">1.2 mm</span></div>
      <div><span class="k">Temperature rise</span><span class="v">40 °C</span></div>
      <div><span class="k">Material</span><span class="v">Steel, E = 200 GPa, α = 12 × 10⁻⁶/°C</span></div>
      <div><span class="k">Area</span><span class="v">600 mm²</span></div>
    </div>
    <p>The bar is fixed at one end; the other end can move 1.2 mm before contacting a rigid support. Find the thermal stress and the force on the support.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Free expansion: δ<sub>T</sub> = 12 × 10⁻⁶ × 40 × 4000 = <strong>1.92 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Since 1.92 mm &gt; 1.2 mm, the gap closes and the remaining 0.72 mm is prevented. The bar is restrained only for that remaining movement.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Restrained strain = (δ<sub>T</sub> − g)/L = (1.92 − 1.2)/4000 = 0.72/4000 = <strong>1.80 × 10⁻⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>σ = E × strain = 200 000 × 1.80 × 10⁻⁴ = <strong>36 MPa</strong> (compression). Equivalent form: σ = E(αΔT − g/L) = 200 000(480 × 10⁻⁶ − 300 × 10⁻⁶) = 36 MPa ✓.</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>Force: P = σA = 36 × 600 = <strong>21.6 kN</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> σ = <b>36 MPa</b> compression; P = <b>21.6 kN</b>.
          <div class="interpret">Had the gap been 2.0 mm or more, the free expansion (1.92 mm) would not have closed it and the stress would be zero. Had the bar been fully restrained, the stress would have been 96 MPa — nearly three times larger. The gap is therefore a deliberate design device: it caps the thermal stress at a predictable value.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl adv">Advanced 2</span><span class="pt">External load and temperature acting together</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Steel</span><span class="v">A = 400 mm², E = 200 GPa, α = 12 × 10⁻⁶/°C</span></div>
      <div><span class="k">Copper</span><span class="v">A = 600 mm², E = 100 GPa, α = 17 × 10⁻⁶/°C</span></div>
      <div><span class="k">Load</span><span class="v">100 kN compression</span></div>
      <div><span class="k">Temperature rise</span><span class="v">30 °C</span></div>
    </div>
    <p>The two bars are bonded in parallel. Find the final stress in each material. Take tension positive.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Both materials have the same strain ε. The mechanical strain is (ε − αΔT), so the stress is σ = E(ε − αΔT).</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Equilibrium: σ<sub>s</sub>A<sub>s</sub> + σ<sub>cu</sub>A<sub>cu</sub> = −P (compression is negative).
          <div class="math-block">\[ E_sA_s(\varepsilon-\alpha_s\Delta T)+E_{cu}A_{cu}(\varepsilon-\alpha_{cu}\Delta T)=-100\,000 \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Compute the rigidities: E<sub>s</sub>A<sub>s</sub> = 80 × 10⁶ N; E<sub>cu</sub>A<sub>cu</sub> = 60 × 10⁶ N; sum = 140 × 10⁶ N. The thermal term is ΔT(E<sub>s</sub>A<sub>s</sub>α<sub>s</sub> + E<sub>cu</sub>A<sub>cu</sub>α<sub>cu</sub>) = 30(960 + 1020) = 59 400 N.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Solve: ε(140 × 10⁶) = −100 000 + 59 400 = −40 600, so ε = <strong>−2.90 × 10⁻⁴</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>σ<sub>s</sub> = 200 000(−2.90 × 10⁻⁴ − 360 × 10⁻⁶) = <strong>−130 MPa</strong>; σ<sub>cu</sub> = 100 000(−2.90 × 10⁻⁴ − 510 × 10⁻⁶) = <strong>−80 MPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> Steel <b>130 MPa compression</b>; copper <b>80 MPa compression</b>.
          <div class="interpret">Pure mechanical loading would give 142.9 MPa and 71.4 MPa. Heating relieves the steel (lower α) but increases the copper stress (higher α). Both remain compressive because the external load dominates. Check equilibrium: 130 × 400 + 80 × 600 = 100 000 N ✓. Note that superposition with the separate thermal solution would give the same result only if both solutions use the same sign convention.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 1</span><span class="pt">Anchored steel main — force and expansion joint</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Pipe</span><span class="v">600 mm diameter, 8 mm wall</span></div>
      <div><span class="k">Length between anchors</span><span class="v">60 m</span></div>
      <div><span class="k">Temperature rise</span><span class="v">35 °C</span></div>
      <div><span class="k">Steel</span><span class="v">E = 200 GPa, α = 12 × 10⁻⁶/°C</span></div>
    </div>
    <p>(a) Find the free expansion and the anchor force if the pipe is fully restrained. (b) If an expansion joint allows 20 mm of movement, find the remaining thermal stress.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>Approximate wall area: A ≈ πDt = π × 600 × 8 = <strong>15 080 mm²</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Free expansion: δ<sub>T</sub> = 12 × 10⁻⁶ × 35 × 60 000 = <strong>25.2 mm</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Fully restrained stress: σ = EαΔT = 200 000 × 12 × 10⁻⁶ × 35 = <strong>84 MPa</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Anchor force: P = σA = 84 × 15 080 = 1.267 × 10⁶ N ≈ <strong>1267 kN</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>With a 20 mm joint, the restrained movement is 25.2 − 20 = 5.2 mm over 60 m. σ = E(αΔT − 20/L) = 200 000(420 × 10⁻⁶ − 20/60 000) = 200 000(420 − 333.3) × 10⁻⁶ = <strong>17.3 MPa</strong>.</div></div>
        <div class="answer"><span class="al">Answer</span> (a) δ<sub>T</sub> = <b>25.2 mm</b>, σ = <b>84 MPa</b>, P ≈ <b>1267 kN</b>. (b) With a 20 mm joint, σ = <b>17.3 MPa</b>.
          <div class="interpret">The joint reduces the stress by a factor of almost five. This is why long transmission mains are divided into anchored sections with expansion joints or loops. The anchor must still be designed for the residual force plus thrust at bends, but the pipe wall and the anchor are both relieved. Note that the exact wall area (using the mean diameter) is 14 879 mm², about 1.3% less; the thin-wall approximation is adequate for a first design.</div>
        </div>
      </div>
    </details>
  </div>
</div>

<div class="problem">
  <div class="problem-head"><span class="lvl comp">Competitive 2</span><span class="pt">Two bars in series between rigid supports</span></div>
  <div class="problem-body">
    <div class="pdata">
      <div><span class="k">Steel segment</span><span class="v">L = 500 mm, A = 600 mm², E = 200 GPa, α = 12 × 10⁻⁶/°C</span></div>
      <div><span class="k">Brass segment</span><span class="v">L = 500 mm, A = 900 mm², E = 100 GPa, α = 19 × 10⁻⁶/°C</span></div>
      <div><span class="k">Temperature rise</span><span class="v">50 °C</span></div>
      <div><span class="k">Supports</span><span class="v">Rigid at both ends of the compound member</span></div>
    </div>
    <p>The bars are placed end to end between rigid supports. Find the compressive force and the stress in each material.</p>
    <details class="sol">
      <summary>Step-by-step solution</summary>
      <div class="sol-body">
        <div class="sol-step"><div class="sl">Step 1</div><div>This is a <strong>series</strong> arrangement: both bars carry the same force P, but their free expansions and elastic shortenings add. The total change in length must be zero.</div></div>
        <div class="sol-step"><div class="sl">Step 2</div><div>Total free expansion:
          <div class="math-block">\[ \delta_T=(\alpha_s+\alpha_b)\Delta T L=(12+19)\times10^{-6}\times50\times500=0.775\ \text{mm} \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 3</div><div>Total elastic shortening:
          <div class="math-block">\[ \frac{PL}{A_sE_s}+\frac{PL}{A_bE_b}=P\left(\frac{500}{600\times200\,000}+\frac{500}{900\times100\,000}\right)=P(9.722\times10^{-6}) \]</div></div></div>
        <div class="sol-step"><div class="sl">Step 4</div><div>Set free expansion equal to elastic shortening: P = 0.775/9.722 × 10⁻⁶ = <strong>79.7 kN</strong>.</div></div>
        <div class="sol-step"><div class="sl">Step 5</div><div>σ<sub>s</sub> = 79 714/600 = <strong>132.9 MPa</strong>; σ<sub>b</sub> = 79 714/900 = <strong>88.6 MPa</strong>. Both compression.</div></div>
        <div class="answer"><span class="al">Answer</span> P = <b>79.7 kN</b>; σ<sub>steel</sub> = <b>132.9 MPa</b>; σ<sub>brass</sub> = <b>88.6 MPa</b> (both compression).
          <div class="interpret">Contrast this with the parallel case: here the <em>force</em> is common and the <em>deformation</em> adds. The steel has the smaller area and therefore the higher stress. The brass expands more freely (higher α) but its larger area and lower modulus mean it shares the same force at lower stress. Recognising series versus parallel is the decisive step — the arithmetic follows.</div>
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
  sub: "Where compound bars and thermal stress decide reinforcement, joints, bearings and anchor forces.",
  html: String.raw`
<p>This module is unusual in that its two ideas appear in almost every civil engineering discipline. The examples below show the decision each calculation controls.</p>

<h3>1. Reinforced concrete — the universal compound bar</h3>
<p>Concrete and steel are bonded, so they share strain. The modular ratio converts steel area into equivalent concrete and gives the working stresses. In a column, the steel carries a disproportionate share of the load; in a beam, the transformed section locates the neutral axis and the steel stress follows from the concrete stress. Every RC drawing in a water-treatment plant is an application of this module.</p>

<h3>2. Water transmission mains</h3>
<p>A steel main is a restrained cylinder. Axial restraint comes from thrust blocks, valves, bends and soil friction; hoop stress comes from internal pressure. The axial thermal stress EαΔT can be comparable to the hoop stress, so the two are combined. Long mains are divided into sections with expansion joints, loops (U-legs) or bellows; the joint gap is sized as αΔTL plus a margin. Anchor blocks are then designed for the residual force at bends and tees.</p>

<h3>3. Bridge bearings and expansion joints</h3>
<p>A 40 m steel girder expands about 19 mm over a 40 °C range. One end is fixed, the other carries a roller or sliding bearing. The fixed pier must resist the thermal force if the bearing is locked; the movable bearing must allow the movement without transferring it. Expansion joints at the deck ends accommodate the same movement. A jammed bearing converts a free movement into a large force — a common cause of pier cracking.</p>

<h3>4. Continuously welded rail</h3>
<p>Welded rail is restrained by fastenings and ballast. The stress-free temperature is chosen near the mean annual temperature so that the rail experiences roughly equal tensile and compressive extremes. A 35 °C rise above the stress-free temperature gives 84 MPa compression; a 35 °C fall gives 84 MPa tension. Rail expansion devices and carefully controlled installation temperature keep the stress within safe limits.</p>

<h3>5. Composite steel–concrete floors and beams</h3>
<p>Shear connectors force the steel beam and concrete slab to bend together. The transformed-section method converts the slab into equivalent steel (or the beam into equivalent concrete), and the section properties follow. The same method is used for composite columns, timber–concrete floors and FRP-strengthened members.</p>

<h3>6. Prestressed concrete</h3>
<p>When the jack is released, the wire and the concrete form a compound bar. Compatibility requires equal strain at the interface; equilibrium requires the wire tension to equal the concrete compression. The initial prestress, the elastic shortening and the long-term losses (creep, shrinkage, relaxation) are all analysed with the equations of this module.</p>

<h3>7. Mass concrete and thermal cracking</h3>
<p>As mass concrete hydrates, it heats up and then cools. The outer surface cools first while the core remains warm; the differential movement is restrained by the concrete itself, producing tensile surface stress. If it exceeds the tensile strength, a crack forms. Cooling pipes, low-heat cement, pour sequencing and minimum reinforcement are all attempts to control the thermal gradient and the resulting self-equilibrating stress.</p>

<h3>8. Pipe bridges and industrial pipework</h3>
<p>Steam and hot-water lines expand significantly between cold and operating conditions. The support and anchor layout is designed so that expansion is absorbed by loops and flexible bends rather than by the equipment nozzles. The anchor force at each end is AEαΔT for the restrained length, which can be hundreds of kilonewtons on a large-diameter line.</p>

<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">The design habit for this module</b>
    <p>First decide the arrangement: <strong>parallel</strong> (equal strain, forces add) or <strong>series</strong> (equal force, deformations add). Then write equilibrium and compatibility. For thermal problems, compare the free movement with the available movement before writing any stress formula. Three decisions solve almost every problem.</p>
  </div>
</div>
`
},

{
  id: "formulas",
  title: "Important Formulas & Shortcuts",
  sub: "A one-page revision sheet with applicability conditions and the shortcuts that save examination time.",
  html: String.raw`
<h3>Compound bars</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Formula</th><th>Conditions / notes</th></tr></thead>
  <tbody>
    <tr><td>Equilibrium</td><td class="num">P = ΣPᵢ = ΣσᵢAᵢ</td><td>Parallel members sharing a load</td></tr>
    <tr><td>Compatibility</td><td class="num">δ₁ = δ₂ = … = δₙ</td><td>Rigid plates or bonded interface; equal strain</td></tr>
    <tr><td>Load share</td><td class="num">P₁/P₂ = A₁E₁/(A₂E₂)</td><td>Load follows axial rigidity AE</td></tr>
    <tr><td>Stress ratio</td><td class="num">σ₁/σ₂ = E₁/E₂</td><td>Same strain; both elastic</td></tr>
    <tr><td>General stress</td><td class="num">σᵢ = EᵢP/ΣAⱼEⱼ</td><td>n parallel elastic members</td></tr>
    <tr><td>Concrete stress</td><td class="num">σ_c = P/(A_c + mA_s)</td><td>Reinforced concrete, working stress</td></tr>
    <tr><td>Steel stress</td><td class="num">σ_s = mσ_c</td><td>m = E_s/E_c</td></tr>
    <tr><td>Transformed area</td><td class="num">A_eq = A_c + mA_s</td><td>Equivalent single material</td></tr>
    <tr><td>Modular ratio (IS)</td><td class="num">m = 280/(3σ_cbc)</td><td>Working-stress design; includes creep</td></tr>
    <tr><td>Series deformation</td><td class="num">δ = ΣP Lᵢ/(AᵢEᵢ)</td><td>Same force P in each segment</td></tr>
    <tr><td>Bolt preload</td><td class="num">δ_b + δ_t = nut advance</td><td>Bolt in tension, sleeve in compression</td></tr>
  </tbody>
</table>
</div>

<h3>Temperature stress</h3>
<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Quantity</th><th>Formula</th><th>Conditions / notes</th></tr></thead>
  <tbody>
    <tr><td>Free expansion</td><td class="num">δ_T = αΔT L</td><td>No restraint → zero stress</td></tr>
    <tr><td>Fully restrained stress</td><td class="num">σ = EαΔT</td><td>Length cancels; heating → compression</td></tr>
    <tr><td>Restrained force</td><td class="num">P = AEαΔT</td><td>Force grows with area</td></tr>
    <tr><td>Partial restraint (gap g)</td><td class="num">σ = E(αΔT − g/L)</td><td>Only if αΔT L &gt; g; otherwise zero</td></tr>
    <tr><td>Composite thermal force</td><td class="num">P = (α₂ − α₁)ΔT / [1/(A₁E₁) + 1/(A₂E₂)]</td><td>Bonded two-material bar, no external load</td></tr>
    <tr><td>Self-equilibrating stresses</td><td class="num">σ₁ = P/A₁, σ₂ = P/A₂</td><td>Higher-α material in compression</td></tr>
    <tr><td>Superposition</td><td class="num">σ_total = σ_mech + σ_thermal</td><td>Linear elastic; consistent signs</td></tr>
    <tr><td>Expansion-joint gap</td><td class="num">g ≥ αΔT L</td><td>No thermal stress if the gap is large enough</td></tr>
  </tbody>
</table>
</div>

<h3>Shortcuts and sanity checks</h3>
<ul>
  <li><strong>Load share shortcut:</strong> Pᵢ/P = AᵢEᵢ/ΣAⱼEⱼ. No need to solve simultaneous equations every time.</li>
  <li><strong>Thermal stress in steel:</strong> Eα ≈ 2.4 MPa per °C. A 40 °C change → about 96 MPa. Use this to sanity-check any steel thermal answer.</li>
  <li><strong>Thermal stress in concrete:</strong> Eα ≈ 0.25 MPa per °C. A 40 °C change → about 10 MPa, already near its tensile strength.</li>
  <li><strong>Gap check:</strong> if αΔT L ≤ g, stress is zero. Always compute the free expansion first.</li>
  <li><strong>Sign check:</strong> heating a restrained bar → compression; the higher-α material in a bonded pair → compression.</li>
  <li><strong>Equilibrium check:</strong> after computing stresses, verify ΣσᵢAᵢ equals the applied load (or zero for a purely thermal problem).</li>
</ul>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Two equations, every time</b>
    <p>For any compound or restrained member, write (1) equilibrium and (2) compatibility before touching a calculator. If you cannot write both, you do not yet understand the problem — and no amount of arithmetic will rescue it.</p>
  </div>
</div>
`
},

{
  id: "mistakes",
  title: "Common Mistakes",
  sub: "The errors that cost marks in examinations and, in practice, cause cracked concrete and pulled joints.",
  html: String.raw`
<p>The mistakes in this topic are mostly errors of arrangement and sign. Each item states the error, why it happens, and the correction.</p>

<h3>1. Using parallel formulas for a series arrangement</h3>
<p><strong>Wrong:</strong> applying δ₁ = δ₂ to two bars placed end to end. <strong>Right:</strong> in series the <em>force</em> is common and the <em>deformations add</em>. Parallel members share strain; series members share force. Decide which one you have before writing anything.</p>

<h3>2. Averaging stresses by area in a compound bar</h3>
<p><strong>Wrong:</strong> σ = P/(A_c + A_s) for reinforced concrete. <strong>Right:</strong> σ_c = P/(A_c + mA_s) and σ_s = mσ_c. The average stress is not the stress in either material, and using it can underestimate the steel stress by a factor of m.</p>

<h3>3. Applying σ = EαΔT to a free bar</h3>
<p>A bar that is free to expand develops strain αΔT and <em>zero stress</em>. The formula applies only when expansion is fully prevented. Draw the compatibility statement: free expansion minus elastic shortening equals actual movement.</p>

<h3>4. Assuming thermal stress depends on length</h3>
<p>For full restraint, σ = EαΔT is independent of L. Students often multiply by length or divide by area when neither belongs in the stress expression. Length affects the free expansion and the total force (through area), not the stress.</p>

<h3>5. Getting the sign of thermal stress wrong</h3>
<p>Heating a fully restrained bar produces <strong>compression</strong>; cooling produces tension. In a bonded pair, the <strong>higher-α</strong> material goes into compression. Write the sign convention at the top of the solution and keep it consistent.</p>

<h3>6. Forgetting to check the gap first</h3>
<p>If the available gap is larger than the free expansion, no stress develops. Applying the partial-restraint formula blindly gives a negative stress — a clear signal that the case is wrong. Compare αΔT L with g before substituting.</p>

<h3>7. Mixing E units with stress units</h3>
<p>E = 200 GPa = 200 000 MPa = 200 000 N/mm². αΔT is dimensionless. The product EαΔT is in MPa only if E is in N/mm². Using E = 200 (GPa) with αΔT gives an answer 1000 times too small.</p>

<h3>8. Using the wrong modular ratio</h3>
<p>m = E_s/E_c is the elastic ratio (about 8 for normal concrete). The code working-stress value m = 280/(3σ_cbc) is larger (about 13 for M20) because it accounts for creep. State which one you are using; do not mix them within one problem.</p>

<h3>9. Ignoring yielding</h3>
<p>The elastic formulas assume both materials remain elastic. If one component reaches yield, it cannot take more stress, and the load redistributes. Check the computed stresses against the yield strengths before declaring the answer valid — particularly in high-strength steel + soft aluminium combinations.</p>

<h3>10. Superposing without a common sign convention</h3>
<p>Adding mechanical and thermal stresses requires both to be expressed with the same sign convention. If the mechanical stress is compressive (negative) and the thermal stress is also compressive, they add; if one is tensile, they partially cancel. Mixing conventions produces answers that are wrong by twice the thermal stress.</p>

<h3>11. Treating the transformed area as a real area</h3>
<p>A_eq = A_c + mA_s is a mathematical device for stress analysis. Do not use it for weight, volume, cost or stiffness in any other context. The real section has the real areas; the steel stress must be recovered by multiplying by m.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">A five-second self-check</b>
    <p>(1) Parallel or series? (2) Is the movement free, fully restrained, or limited by a gap? (3) Are all stresses below yield? (4) Do the forces balance? (5) Is the sign consistent? Five questions catch almost every error in this topic.</p>
  </div>
</div>
`
}
);
