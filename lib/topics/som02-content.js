/* ============================================================
   TOPIC som-02 — Compound Bars & Temperature Stresses
   Part 1: sections 1–6 (introduction, fundamentals, compound-bar
   derivation, transformed section, thermal stress, partial
   restraint and composite thermal stress)
   ============================================================ */

window.SOM02 = {
  meta: {
    title: "Compound Bars & Temperature Stresses",
    subtitle: "When members must move together, or are forbidden to move, equilibrium alone is not enough — compatibility writes the second equation.",
    minutes: 85,
    level: "Applied level",
    exam: "HMWSSB Manager (Civil) · Paper II"
  },

  sections: [],

  definitions: [
    { t: "Compound (composite) bar", d: "A member made of two or more materials rigidly connected so that they deform together under load. Reinforced concrete is the everyday example." },
    { t: "Parallel arrangement", d: "Members share the same deformation and divide the load. Equilibrium plus equal strain solves the problem." },
    { t: "Series arrangement", d: "Members are end-to-end; the same force passes through each, but their deformations add. Used for stepped and multi-material shafts." },
    { t: "Compatibility", d: "A geometric statement that the deformation of connected parts must be consistent — equal elongation in parallel, zero total movement at a fixed support." },
    { t: "Modular ratio (m)", d: "Ratio of the modulus of the reinforcement to that of the parent material, m = E_s/E_c. Converts steel area into equivalent concrete area." },
    { t: "Transformed section", d: "A fictitious section of one material that would deform identically under the same load. Steel is replaced by m times its area of concrete." },
    { t: "Coefficient of thermal expansion (α)", d: "Free strain produced per degree of temperature change, in 1/°C or 1/K. Steel ≈ 12 × 10⁻⁶, concrete ≈ 10 × 10⁻⁶, aluminium ≈ 23 × 10⁻⁶." },
    { t: "Free thermal strain", d: "The expansion αΔT that occurs when the member is completely free. It produces deformation but no stress." },
    { t: "Restrained thermal stress", d: "Stress generated when thermal expansion is prevented. For full restraint σ = EαΔT, compressive on heating." },
    { t: "Partial restraint", d: "Condition in which the member can expand through a limited distance (a gap, a flexible support) before restraint develops." },
    { t: "Self-equilibrating stress", d: "A stress system whose resultant force is zero but which exists because of internal compatibility — for example, thermal stress in a bonded two-material bar with no external load." }
  ],

  revision: [
    "Compound bar = equilibrium (P = ΣPᵢ) + compatibility (δ₁ = δ₂ = …). Two equations, two unknowns.",
    "In parallel, load follows axial rigidity AE: Pᵢ/Pⱼ = AᵢEᵢ/AⱼEⱼ. Stiffer members attract more load.",
    "Equal strain means stress ratio equals modulus ratio: σ₁/σ₂ = E₁/E₂. For steel and concrete, m ≈ 8.",
    "The modular-ratio method replaces steel area A_s by an equivalent concrete area m·A_s; then σ_c = P/(A_c + m·A_s).",
    "Free thermal expansion δ_T = αΔT L produces zero stress. Stress appears only when movement is restrained.",
    "Fully restrained thermal stress is σ = EαΔT — independent of length. Heating gives compression; cooling gives tension.",
    "Partial restraint with a gap g: no stress until αΔT L exceeds g; then σ = E(αΔT − g/L).",
    "In a bonded two-material bar heated with no external load, the higher-α material goes into compression and the lower-α material into tension; the internal forces are equal and opposite.",
    "External load and temperature effects superpose linearly: σ_total = σ_mechanical + σ_thermal, using one consistent sign convention."
  ],

  examTips: [
    "Always write the compatibility equation before substituting numbers. It is where most marks are won or lost.",
    "Check the sign convention at the start: take tension positive, then heating of a fully restrained bar gives a negative (compressive) stress.",
    "σ = EαΔT does not contain L. If an answer depends on length for a fully restrained bar, the method is wrong.",
    "For a compound bar, never average stresses by area. Use P = ΣσᵢAᵢ with σᵢ = Eᵢε.",
    "When a gap is present, first compare free expansion αΔT L with the gap g. Many students apply the restrained formula even when the bar never touches the support.",
    "If one component yields, the elastic solution no longer applies; the yielded material carries a constant stress and the equilibrium equation must be re-solved."
  ]
};

/* ============================================================
   SECTION 1 — Introduction
   ============================================================ */
window.SOM02.sections.push(
{
  id: "intro",
  title: "Introduction",
  sub: "From a single free bar to systems that must move together — or are forbidden to move at all.",
  html: String.raw`
<p class="lead">In Module 01 we studied one bar, made of one material, free to stretch. Almost nothing built by a civil engineer is that simple. A reinforced-concrete column contains steel and concrete bonded together; a steel pipe is anchored between concrete thrust blocks; a bridge deck rests on bearings that allow some movement and resist the rest. Whenever two materials share a load, or a material is prevented from expanding, the single-bar formula is no longer enough.</p>

<h3>Two new questions</h3>
<p>This module answers two questions that Module 01 deliberately postponed:</p>
<ol>
  <li><strong>How do two materials share a load when they must deform together?</strong> The answer combines <em>equilibrium</em> with <em>compatibility</em> — the same pair of ideas that underpins every indeterminate structure in Part B.</li>
  <li><strong>What stress appears when expansion is prevented?</strong> The answer is a thermal stress that can be large enough to crack concrete, buckle rails, and pull pipes out of their joints — without any external load at all.</li>
</ol>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">The single idea behind the whole module</b>
    <p>Equilibrium tells you that forces must balance. Compatibility tells you that geometry must be consistent. A compound bar or a restrained thermal expansion is <em>statically indeterminate</em>: equilibrium alone leaves the internal forces unknown, and compatibility supplies the missing equation. Learn to write both, and the numerical work becomes routine.</p>
  </div>
</div>

<h3>Why it matters in water-supply engineering</h3>
<ul>
  <li><strong>Reinforced-concrete structures.</strong> Every RC beam, column, tank wall and footing is a compound bar. The steel and concrete strains are equal at a bonded interface; the modular ratio distributes the force. Getting this wrong overestimates the concrete stress and underestimates the steel stress.</li>
  <li><strong>Steel pipelines.</strong> A 60 m length of surface pipe expands about 25 mm over a 35 °C temperature swing. If both ends are anchored, that movement is converted into 84 MPa of compressive stress. Expansion joints and loops exist precisely to keep that stress from developing.</li>
  <li><strong>Bridges and bearings.</strong> A 40 m steel bridge girder grows about 19 mm over 40 °C. Bearings allow the movement; fixed piers must be designed for the force if they do not.</li>
  <li><strong>Railway track.</strong> Continuously welded rail is restrained by its fastenings. A 35 °C rise can generate 84 MPa in the rail — the reason for stress-free temperature control and rail expansion devices.</li>
  <li><strong>Prestressed concrete.</strong> The prestressing wire and the concrete form a compound bar from the moment the jack is released; the initial tension and the resulting compression are a compatibility problem.</li>
  <li><strong>Composite steel–concrete floors.</strong> Shear connectors force the steel beam and concrete slab to bend together; the transformed-section method converts the composite into an equivalent steel or concrete section.</li>
</ul>

<h3>What you will be able to do</h3>
<p>By the end of this module you should be able to:</p>
<ul>
  <li>derive the load sharing between any number of parallel elastic members from first principles;</li>
  <li>compute stresses in reinforced concrete using the modular-ratio and transformed-section methods;</li>
  <li>derive and apply σ = EαΔT, including its sign and its independence from length;</li>
  <li>handle partial restraint, gaps, and yielding of one component;</li>
  <li>solve a bonded two-material bar under a temperature change with no external load;</li>
  <li>superpose mechanical and thermal stresses correctly.</li>
</ul>

<figure>
<svg viewBox="0 0 720 300" role="img" aria-labelledby="fig2-1t">
  <title id="fig2-1t">Two materials bonded between rigid plates share a load in proportion to their axial rigidity</title>
  <defs>
    <marker id="ar2a" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#0f4c66"/></marker>
    <marker id="ar2b" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#c07429"/></marker>
    <pattern id="hat2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#9fb0b5" stroke-width="1.5"/></pattern>
  </defs>

  <!-- rigid top plate -->
  <rect x="150" y="52" width="300" height="16" rx="2" fill="#2a4757"/>
  <text x="300" y="43" text-anchor="middle" font-size="11" fill="#3d5a68">rigid plate — plane sections remain plane</text>

  <!-- concrete member -->
  <rect x="172" y="68" width="110" height="168" fill="#e7e4d8" stroke="#8f8b78" stroke-width="1.6"/>
  <text x="227" y="140" text-anchor="middle" font-size="12" fill="#5c594b">Concrete</text>
  <text x="227" y="158" text-anchor="middle" font-size="10" fill="#6f6c5d">A_c , E_c</text>
  <text x="227" y="176" text-anchor="middle" font-size="10" fill="#6f6c5d">σ_c = E_c ε</text>

  <!-- steel member -->
  <rect x="310" y="68" width="70" height="168" fill="#d9c3a3" stroke="#b58a4e" stroke-width="1.6"/>
  <text x="345" y="140" text-anchor="middle" font-size="12" fill="#6b4d22">Steel</text>
  <text x="345" y="158" text-anchor="middle" font-size="10" fill="#7a5a2c">A_s , E_s</text>
  <text x="345" y="176" text-anchor="middle" font-size="10" fill="#7a5a2c">σ_s = E_s ε</text>

  <!-- bottom plate -->
  <rect x="150" y="236" width="300" height="16" rx="2" fill="#2a4757"/>

  <!-- load arrows -->
  <line x1="300" y1="8" x2="300" y2="46" stroke="#0f4c66" stroke-width="2.2" marker-end="url(#ar2a)"/>
  <text x="312" y="24" font-size="12" fill="#0f4c66">P (total)</text>

  <!-- equal deformation bracket -->
  <line x1="392" y1="68" x2="392" y2="236" stroke="#c07429" stroke-width="1.4" stroke-dasharray="4 4"/>
  <line x1="386" y1="68" x2="398" y2="68" stroke="#c07429" stroke-width="1.4"/>
  <line x1="386" y1="236" x2="398" y2="236" stroke="#c07429" stroke-width="1.4"/>
  <text x="404" y="150" font-size="11" fill="#a8661f">same δ</text>
  <text x="404" y="166" font-size="11" fill="#a8661f">same ε</text>

  <!-- equilibrium labels -->
  <text x="530" y="92" font-size="12" fill="#0f4c66">Equilibrium:</text>
  <text x="530" y="112" font-size="12" fill="#334f5c">P = P_c + P_s</text>
  <text x="530" y="142" font-size="12" fill="#0f4c66">Compatibility:</text>
  <text x="530" y="162" font-size="12" fill="#334f5c">δ_c = δ_s  ⇒  ε_c = ε_s</text>
  <text x="530" y="196" font-size="11" fill="#7a5a2c">Stiffer material → higher stress</text>
  <text x="530" y="214" font-size="11" fill="#7a5a2c">and a larger share of the load.</text>
</svg>
<figcaption><b>Figure 1.</b> A compound bar in parallel. The rigid plates force both materials to the same strain, so the stresses are fixed by their moduli and the load divides in proportion to AE.</figcaption>
</figure>

<p>The rest of the module is an exercise in writing those two equations cleanly and never confusing a parallel arrangement (equal strain) with a series arrangement (equal force).</p>
`
},

/* ============================================================
   SECTION 2 — Fundamental concepts
   ============================================================ */
{
  id: "fundamentals",
  title: "Fundamental Concepts",
  sub: "The vocabulary and the two arrangements — parallel and series — that determine which quantity is shared.",
  html: String.raw`
<p>Before deriving anything, fix the vocabulary. Most confusion in this topic comes from applying a parallel formula to a series problem, or from forgetting that temperature can create stress without any external load.</p>

<h3>Compound bar, clearly defined</h3>
<p>A <strong>compound bar</strong> (also called a composite bar) is a member formed from two or more materials that are connected so that they deform together. The connection may be mechanical (end plates, keys, bolts), adhesive (epoxy, grout), or chemical (bond between concrete and reinforcing steel). Whatever the mechanism, the structural idealisation is the same: <em>plane sections remain plane</em>, so the strain is continuous across the interface.</p>

<div class="definition">
  <div class="dt">Parallel vs series — the first decision</div>
  <div class="dd">
    <p><b>Parallel:</b> the members lie side by side and share the load. They have the <em>same strain</em> and their forces add. Example: steel bars embedded in a concrete column.</p>
    <p><b>Series:</b> the members are end to end and share the force. They carry the <em>same force</em> and their deformations add. Example: a steel bolt through an aluminium sleeve, or a stepped shaft.</p>
    <p>Identify which arrangement you have before writing a single equation. The formulas are different, and mixing them is the commonest conceptual error in this topic.</p>
  </div>
</div>

<h3>Equilibrium and compatibility</h3>
<p><strong>Equilibrium</strong> is a statement about forces: the sum of the internal forces equals the external load. <strong>Compatibility</strong> is a statement about geometry: the deformations of connected parts must be consistent. For a compound bar, the two statements are:</p>
<div class="math-block">\[ \underbrace{P=P_1+P_2+\cdots+P_n}_{\text{equilibrium}}\qquad\qquad \underbrace{\delta_1=\delta_2=\cdots=\delta_n}_{\text{compatibility}} \]</div>
<p>For a single material the compatibility equation is trivially satisfied and only equilibrium is needed. For two materials the internal force distribution is indeterminate without compatibility — which is exactly why the problem is interesting.</p>

<h3>Modular ratio</h3>
<p>The <strong>modular ratio</strong> compares the stiffness of the two materials:</p>
<div class="math-block">\[ m=\frac{E_s}{E_c} \]</div>
<p>If steel has eight times the modulus of concrete, then at equal strain steel carries eight times the stress. The modular ratio converts a two-material problem into a one-material problem: replace the steel area by <em>m</em> times its area of concrete, and analyse a homogeneous section. This is the <strong>transformed-section method</strong>, and it is the basis of working-stress design of reinforced concrete.</p>

<h3>Coefficient of thermal expansion</h3>
<p>Most materials expand when heated and contract when cooled. Over modest temperature ranges the free strain is proportional to the temperature change:</p>
<div class="math-block">\[ \varepsilon_T=\alpha\,\Delta T \qquad\Longrightarrow\qquad \delta_T=\alpha\,\Delta T\,L \]</div>
<p>The coefficient α is a material property. It is not a strength property: a strong material can have a high or low α. What matters structurally is the product <em>Eα</em> — the stress generated per degree when expansion is fully prevented.</p>

<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Material</th><th>E (GPa)</th><th>α (10⁻⁶/°C)</th><th>Eα (MPa/°C)</th><th>σ at ΔT = 40 °C (MPa)</th></tr></thead>
  <tbody>
    <tr><td>Mild steel</td><td>200</td><td>12</td><td>2.40</td><td>96</td></tr>
    <tr><td>High-strength steel</td><td>200</td><td>12</td><td>2.40</td><td>96</td></tr>
    <tr><td>Concrete</td><td>25</td><td>10</td><td>0.25</td><td>10</td></tr>
    <tr><td>Aluminium</td><td>70</td><td>23</td><td>1.61</td><td>64</td></tr>
    <tr><td>Copper</td><td>110</td><td>17</td><td>1.87</td><td>75</td></tr>
    <tr><td>Brass</td><td>100</td><td>19</td><td>1.90</td><td>76</td></tr>
    <tr><td>Cast iron</td><td>120</td><td>11</td><td>1.32</td><td>53</td></tr>
    <tr><td>Timber (parallel to grain)</td><td>10</td><td>5</td><td>0.05</td><td>2</td></tr>
  </tbody>
</table>
</div>
<p class="small muted">Values are typical. Codes give ranges; the exact value depends on alloy, aggregate, moisture and temperature. Always state the value you use.</p>

<h3>Free, restrained and partially restrained</h3>
<ul>
  <li><strong>Free:</strong> the member expands or contracts without hindrance. Strain αΔT exists; stress is zero. A ruler on a desk heated by the sun is (nearly) free.</li>
  <li><strong>Fully restrained:</strong> both ends are fixed and no movement is possible. The member cannot change length, so the thermal strain is converted entirely into elastic strain: σ = EαΔT. A rail welded into a continuously supported track is approximately fully restrained.</li>
  <li><strong>Partially restrained:</strong> the member can move a limited amount — through a gap, against a spring, or against a yielding support. The stress depends on how much movement is actually prevented.</li>
</ul>

<h3>Self-equilibrating stress</h3>
<p>A bonded two-material bar heated with no external load develops stresses even though the net force is zero. The higher-α material tries to expand more, is held back by the lower-α material, and ends up in compression; the lower-α material is dragged into tension. The two forces are equal and opposite, so the bar as a whole is in equilibrium. This is a <strong>self-equilibrating stress system</strong>, and it is the reason a bimetallic strip bends and a concrete pavement can crack on a hot day even when no vehicle has touched it.</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">Temperature stress is not caused by the temperature</b>
    <p>It is caused by the <em>restraint</em> of thermal movement. A bar heated freely has strain but no stress; a bar held at constant length has stress but no net strain. Always identify which displacement is prevented before choosing a formula.</p>
  </div>
</div>
`
},

/* ============================================================
   SECTION 3 — Compound-bar derivation
   ============================================================ */
{
  id: "derivation",
  title: "Compound Bars — Equilibrium + Compatibility",
  sub: "The complete derivation for two materials, generalised to n materials, and the load-sharing rule that follows from it.",
  html: String.raw`
<p>We derive the result for two materials bonded in parallel, because every result for n materials is a direct generalisation. The member has length L. Material 1 has area A₁ and modulus E₁; material 2 has area A₂ and modulus E₂. A total axial load P is applied through rigid end plates, so both materials shorten (or extend) by the same amount.</p>

<h3>Step 1 — Equilibrium</h3>
<p>The end plates transmit the total load to both materials. If P₁ and P₂ are the forces carried by each, then</p>
<div class="math-block">\[ P=P_1+P_2 \tag{1} \]</div>
<p>This is one equation with two unknowns. It is not enough on its own — the member is statically indeterminate to the first degree.</p>

<h3>Step 2 — Compatibility</h3>
<p>Rigid plates and a bonded interface force equal deformation over the common length:</p>
<div class="math-block">\[ \delta_1=\delta_2 \tag{2} \]</div>
<p>Using δ = PL/AE for each material at the same length L:</p>
<div class="math-block">\[ \frac{P_1L}{A_1E_1}=\frac{P_2L}{A_2E_2} \]</div>
<p>The length cancels. Rearranging gives the <strong>load-share ratio</strong>:</p>
<div class="math-block">\[ \boxed{\frac{P_1}{P_2}=\frac{A_1E_1}{A_2E_2}} \tag{3} \]</div>

<h3>Step 3 — Solve for the internal forces</h3>
<p>From (3), P₁ = P₂ A₁E₁/(A₂E₂). Substitute into (1):</p>
<div class="math-block">\[ P_2\left(\frac{A_1E_1}{A_2E_2}+1\right)=P \qquad\Longrightarrow\qquad P_2=\frac{P\,A_2E_2}{A_1E_1+A_2E_2} \]</div>
<p>and symmetrically</p>
<div class="math-block">\[ P_1=\frac{P\,A_1E_1}{A_1E_1+A_2E_2} \tag{4} \]</div>
<p>Each material carries a share of the load proportional to its <strong>axial rigidity</strong> AE. This is the single most useful sentence in the topic.</p>

<h3>Step 4 — Stresses</h3>
<p>Divide each force by its own area:</p>
<div class="math-block">\[ \sigma_1=\frac{P_1}{A_1}=\frac{P\,E_1}{A_1E_1+A_2E_2},\qquad \sigma_2=\frac{P\,E_2}{A_1E_1+A_2E_2} \tag{5} \]</div>
<p>Their ratio is</p>
<div class="math-block">\[ \boxed{\frac{\sigma_1}{\sigma_2}=\frac{E_1}{E_2}} \tag{6} \]</div>
<p>Equal strain means stresses are in the ratio of the moduli — not the areas. Confusing the two ratios is the classic error.</p>

<h3>Step 5 — Generalisation to n materials</h3>
<p>For n parallel members, equilibrium is P = ΣPᵢ and compatibility is ε₁ = ε₂ = … = εₙ = ε. Since σᵢ = Eᵢε,</p>
<div class="math-block">\[ P=\sum_i \sigma_iA_i=\varepsilon\sum_i A_iE_i \qquad\Longrightarrow\qquad \varepsilon=\frac{P}{\sum_i A_iE_i} \]</div>
<p>and therefore</p>
<div class="math-block">\[ \boxed{\sigma_i=\frac{E_i\,P}{\sum_j A_jE_j}} \tag{7} \]</div>
<p>The denominator ΣAⱼEⱼ is the <strong>total axial rigidity</strong> of the compound section. Equation (7) is worth remembering in this form: it contains equilibrium, compatibility and Hooke's law in one line.</p>

<h3>Step 6 — The modular-ratio form</h3>
<p>For steel and concrete it is conventional to divide numerator and denominator by E_c and write m = E_s/E_c:</p>
<div class="math-block">\[ \sigma_c=\frac{P}{A_c+m A_s},\qquad \sigma_s=m\,\sigma_c \tag{8} \]</div>
<p>The quantity (A_c + mA_s) is the <strong>equivalent concrete area</strong> — the area of concrete that would carry the same load at the same strain. This is the working-stress formula used in reinforced-concrete design, and it is derived here from nothing more than equilibrium and compatibility.</p>

<div class="viz" data-viz="composite-bar">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> Interactive 3D · steel core inside a concrete column</div>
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
      <label>Steel area <b data-out="As">4.0 %</b></label>
      <input type="range" data-in="ratio" min="1" max="10" value="4" step="0.5" />
    </div>
  </div>
  <div class="viz-readout">
    <span>σ<sub>c</sub> = <b data-out="sc">9.77 MPa</b></span>
    <span>σ<sub>s</sub> = <b data-out="ss">78 MPa</b></span>
    <span>steel carries <b data-out="share">25.0 %</b></span>
    <span>m = E<sub>s</sub>/E<sub>c</sub> = <b data-out="tot">8.0</b></span>
  </div>
</div>
<p class="viz-note">Drag to orbit the cutaway. At 4% steel area the steel carries about a quarter of the load but experiences eight times the concrete stress. Increase the steel percentage and watch its load share grow faster than its area fraction — the visual statement of Pᵢ ∝ AᵢEᵢ.</p>

<h3>A worked check with round numbers</h3>
<p>Take a 400 × 400 mm column with 1% steel by area, P = 1500 kN, E_s = 200 GPa, E_c = 25 GPa. Then A_g = 160 000 mm², A_s = 1600 mm², A_c = 158 400 mm², m = 8.</p>
<div class="math-block">\[ \sigma_c=\frac{1\,500\,000}{158\,400+8(1600)}=\frac{1\,500\,000}{171\,200}=8.76\ \text{MPa},\qquad \sigma_s=8(8.76)=70.1\ \text{MPa} \]</div>
<p>Check equilibrium: 8.76 × 158 400 + 70.1 × 1600 = 1.387 × 10⁶ + 0.112 × 10⁶ = 1.499 × 10⁶ N ≈ 1500 kN ✓. Note that 1% of area carries about 7.5% of the load. That is the compound-bar effect.</p>

<div class="callout note">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg></div>
  <div>
    <b class="co-title">Why concrete does not carry its share "by area"</b>
    <p>If load were shared by area alone, 1% steel would carry 1% of the load. It carries roughly eight times that because it is eight times stiffer. The reverse is also true: in a member where one component is much softer, that component sheds load to its stiffer neighbour, and its own stress stays low until the stiffer material yields.</p>
  </div>
</div>

<figure>
<svg viewBox="0 0 720 260" role="img" aria-labelledby="fig2-2t">
  <title id="fig2-2t">Load sharing in a parallel compound bar: force divides in proportion to axial rigidity AE</title>
  <defs>
    <marker id="ar2c" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9 z" fill="#c07429"/></marker>
  </defs>
  <!-- total load -->
  <line x1="90" y1="40" x2="90" y2="90" stroke="#0f4c66" stroke-width="2.4" marker-end="url(#ar2c)"/>
  <text x="102" y="62" font-size="12" fill="#0f4c66">P = 1500 kN</text>

  <!-- branching -->
  <path d="M90 96 L90 118 L250 118" fill="none" stroke="#8fa2a8" stroke-width="1.4"/>
  <path d="M250 118 L250 150" fill="none" stroke="#8fa2a8" stroke-width="1.4"/>
  <path d="M90 118 L410 118 L410 150" fill="none" stroke="#8fa2a8" stroke-width="1.4"/>

  <!-- concrete branch -->
  <rect x="190" y="150" width="120" height="58" fill="#e7e4d8" stroke="#8f8b78" stroke-width="1.5"/>
  <text x="250" y="175" text-anchor="middle" font-size="11" fill="#5c594b">Concrete</text>
  <text x="250" y="193" text-anchor="middle" font-size="10" fill="#6f6c5d">A_c = 158 400 mm²</text>
  <text x="250" y="232" text-anchor="middle" font-size="12" fill="#0f4c66">P_c = 1388 kN  (92.5%)</text>

  <!-- steel branch -->
  <rect x="370" y="150" width="80" height="58" fill="#d9c3a3" stroke="#b58a4e" stroke-width="1.5"/>
  <text x="410" y="175" text-anchor="middle" font-size="11" fill="#6b4d22">Steel</text>
  <text x="410" y="193" text-anchor="middle" font-size="10" fill="#7a5a2c">A_s = 1600 mm²</text>
  <text x="410" y="232" text-anchor="middle" font-size="12" fill="#a8661f">P_s = 112 kN  (7.5%)</text>

  <!-- note -->
  <text x="520" y="176" font-size="11" fill="#5e707d">Area ratio 1 : 99</text>
  <text x="520" y="194" font-size="11" fill="#5e707d">Load ratio 1 : 12.4</text>
  <text x="520" y="212" font-size="11" fill="#5e707d">Stress ratio 8 : 1</text>
</svg>
<figcaption><b>Figure 2.</b> The load divides in proportion to AE, not in proportion to area. One per cent of steel area carries about 7.5% of the load because its modulus is eight times greater.</figcaption>
</figure>
`
},

/* ============================================================
   SECTION 4 — Transformed section
   ============================================================ */
{
  id: "transformed",
  title: "The Transformed-Section (Modular Ratio) Method",
  sub: "Replace a two-material section by a fictitious one-material section that deforms identically — then use ordinary stress formulae.",
  html: String.raw`
<p>The modular-ratio method is an idea of great economy: instead of solving two materials at once, convert the section into an <em>equivalent</em> section of one material. The equivalent section must have the same axial rigidity, and it must deform by the same amount under the same load. Then the familiar formulae apply without modification.</p>

<h3>The equivalence</h3>
<p>Consider a concrete area A_c and a steel area A_s in parallel. Their combined axial rigidity is A_cE_c + A_sE_s. Suppose we replace the steel by an area of concrete A_s′ that has the same rigidity:</p>
<div class="math-block">\[ A_s' E_c=A_sE_s \qquad\Longrightarrow\qquad A_s'=\frac{E_s}{E_c}A_s=mA_s \]</div>
<p>The transformed section is therefore a homogeneous concrete section of area</p>
<div class="math-block">\[ \boxed{A_{eq}=A_c+mA_s} \tag{9} \]</div>
<p>Under the same load P it has the same strain as the real section. Its stress is the stress in the concrete; the steel stress is m times larger.</p>

<h3>Why the method works</h3>
<p>The transformation preserves two things that matter:</p>
<ol>
  <li><strong>Axial rigidity.</strong> A_eqE_c = A_cE_c + A_sE_s, so the load–deformation relation is unchanged.</li>
  <li><strong>Strain distribution.</strong> Plane sections remain plane, so the transformed section has the same strain field as the real one.</li>
</ol>
<p>It changes one thing deliberately: the stress in the transformed steel region is the concrete stress, not the real steel stress. That is why we multiply by m at the end. The method is a bookkeeping device, not a physical replacement.</p>

<h3>Procedure</h3>
<ol>
  <li>Compute the modular ratio m = E_s/E_c for the actual materials.</li>
  <li>Replace each steel area A_s by mA_s of concrete; leave concrete areas unchanged.</li>
  <li>Compute the transformed area A_eq = A_c + mA_s.</li>
  <li>Compute the concrete stress σ_c = P/A_eq (for axial load).</li>
  <li>Recover the steel stress σ_s = mσ_c.</li>
  <li>Check equilibrium: σ_cA_c + σ_sA_s = P.</li>
</ol>

<h3>Values of m in practice</h3>
<p>For normal-weight concrete and steel, m ranges from about 6 to 10. IS 456 (working-stress method) uses</p>
<div class="math-block">\[ m=\frac{280}{3\sigma_{cbc}} \]</div>
<p>where σ_cbc is the permissible compressive stress in concrete in bending. For M20 concrete with σ_cbc = 7 MPa, m = 280/21 = 13.3 — higher than the elastic ratio of 8 because it accounts for creep. For a first elastic estimate, m = E_s/E_c is the correct physical value; for code-based working-stress design, use the code value and say so.</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">The transformed section is not a real section</b>
    <p>Do not use the transformed area to compute the weight, the volume of concrete, or the cost. It is a mathematical device for stress analysis only. The real section has the real areas, and the steel stress must be recovered by multiplying by m.</p>
  </div>
</div>

<h3>Worked application</h3>
<p>A 300 × 300 mm column contains four 20 mm bars. P = 800 kN. E_s = 200 GPa, E_c = 25 GPa.</p>
<ul>
  <li>A_s = 4 × π(20)²/4 = 1256.6 mm²; A_g = 90 000 mm²; A_c = 88 743.4 mm²; m = 8.</li>
  <li>A_eq = 88 743.4 + 8 × 1256.6 = 88 743.4 + 10 053.1 = 98 796.5 mm².</li>
  <li>σ_c = 800 000/98 796.5 = 8.10 MPa; σ_s = 8 × 8.10 = 64.8 MPa.</li>
  <li>Check: 8.10 × 88 743.4 + 64.8 × 1256.6 = 718 800 + 81 430 = 800 230 N ≈ 800 kN ✓.</li>
</ul>

<figure>
<svg viewBox="0 0 720 240" role="img" aria-labelledby="fig2-3t">
  <title id="fig2-3t">A reinforced concrete section and its transformed all-concrete equivalent</title>
  <defs>
    <pattern id="hat2s" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="#c9a46a" stroke-width="1.4"/></pattern>
  </defs>

  <!-- actual section -->
  <rect x="70" y="50" width="150" height="150" fill="#e7e4d8" stroke="#8f8b78" stroke-width="1.8"/>
  <!-- steel bars -->
  <circle cx="105" cy="85" r="10" fill="#b58a4e"/>
  <circle cx="185" cy="85" r="10" fill="#b58a4e"/>
  <circle cx="105" cy="165" r="10" fill="#b58a4e"/>
  <circle cx="185" cy="165" r="10" fill="#b58a4e"/>
  <text x="145" y="225" text-anchor="middle" font-size="12" fill="#3d5a68">Actual section</text>
  <text x="145" y="42" text-anchor="middle" font-size="11" fill="#6f6c5d">A_c concrete + A_s steel</text>

  <!-- arrow -->
  <path d="M250 125 L330 125" stroke="#0f4c66" stroke-width="2" marker-end="url(#ar2a)"/>
  <text x="290" y="115" text-anchor="middle" font-size="11" fill="#0f4c66">replace</text>
  <text x="290" y="145" text-anchor="middle" font-size="11" fill="#0f4c66">steel by mA_s</text>

  <!-- transformed section -->
  <rect x="360" y="50" width="150" height="150" fill="#e7e4d8" stroke="#8f8b78" stroke-width="1.8"/>
  <rect x="385" y="68" width="100" height="114" fill="url(#hat2s)" stroke="#c9a46a" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="435" y="120" text-anchor="middle" font-size="11" fill="#8a5e1f">m·A_s</text>
  <text x="435" y="138" text-anchor="middle" font-size="10" fill="#8a5e1f">equivalent</text>
  <text x="435" y="154" text-anchor="middle" font-size="10" fill="#8a5e1f">concrete</text>
  <text x="435" y="225" text-anchor="middle" font-size="12" fill="#3d5a68">Transformed section</text>
  <text x="435" y="42" text-anchor="middle" font-size="11" fill="#6f6c5d">A_eq = A_c + m·A_s</text>

  <!-- note -->
  <text x="560" y="105" font-size="12" fill="#0f4c66">Same strain field</text>
  <text x="560" y="123" font-size="12" fill="#0f4c66">Same axial rigidity</text>
  <text x="560" y="151" font-size="11" fill="#a8661f">σ_s = m · σ_c</text>
  <text x="560" y="169" font-size="11" fill="#5e707d">recover steel stress</text>
</svg>
<figcaption><b>Figure 3.</b> The transformed-section idea. Steel area A_s is replaced by m·A_s of concrete so the section becomes homogeneous; the steel stress is recovered by multiplying the concrete stress by m.</figcaption>
</figure>
`
},

/* ============================================================
   SECTION 5 — Temperature stresses
   ============================================================ */
{
  id: "temperature",
  title: "Temperature Stresses — Free vs Restrained",
  sub: "Why a heated bar can strain without stress, and how full restraint turns temperature into force.",
  html: String.raw`
<p>Temperature changes every structure. The question is not whether a member expands, but whether it is allowed to. The distinction between free and restrained expansion is the whole of this section, and it is where most examination errors occur.</p>

<h3>Case A — Free expansion: strain but no stress</h3>
<p>Let a bar of length L, area A and modulus E be heated by ΔT with both ends free. It expands by</p>
<div class="math-block">\[ \delta_T=\alpha\,\Delta T\,L \]</div>
<p>The strain is αΔT, but the stress is <strong>zero</strong>, because nothing opposes the expansion. There is no force to resist, so there is no internal force. This is not a paradox: stress is the resistance to deformation, and here the deformation is unresisted.</p>

<h3>Case B — Full restraint: stress but no net strain</h3>
<p>Now fix both ends. The bar tries to expand by αΔT L, but the supports prevent any change in length. The result is equivalent to applying a compressive force P that pushes the bar back by exactly the free expansion:</p>
<div class="math-block">\[ \underbrace{\alpha\Delta T\,L}_{\text{free expansion}}-\underbrace{\frac{PL}{AE}}_{\text{elastic shortening}}=0 \tag{10} \]</div>
<p>Solve for P:</p>
<div class="math-block">\[ P=AE\,\alpha\,\Delta T \qquad\Longrightarrow\qquad \boxed{\sigma=\frac{P}{A}=E\,\alpha\,\Delta T} \tag{11} \]</div>
<p>The length cancels completely. This is one of the most important results in the subject: <strong>the thermal stress in a fully restrained bar is independent of its length.</strong> A 100 mm test piece and a 100 m rail develop the same stress for the same ΔT and material. What grows with length is the total force P, because the area must grow to keep the stress the same.</p>

<div class="callout info">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg></div>
  <div>
    <b class="co-title">Sign convention</b>
    <p>Take <strong>tension positive</strong>. Heating (ΔT &gt; 0) of a fully restrained bar produces <strong>compression</strong> (σ negative). Cooling (ΔT &lt; 0) produces tension. In a pipeline, a cold night can put a restrained pipe into tension just as a hot day puts it into compression. Both must be checked.</p>
  </div>
</div>

<div class="viz" data-viz="thermal-bar">
  <div class="viz-top">
    <div class="viz-title"><span class="live"></span> Interactive 3D · free vs restrained thermal expansion</div>
    <span class="viz-badge">THREE.JS · LIVE</span>
  </div>
  <div class="viz-stage">
    <div class="viz-fallback">WebGL is unavailable, but the numerical readouts below still respond to the sliders.</div>
    <div class="viz-badge-live" data-out="mode">fully restrained</div>
  </div>
  <div class="viz-controls" style="grid-template-columns:1.4fr 1fr">
    <div class="ctrl">
      <label>Temperature change ΔT <b data-out="dT">+40 °C</b></label>
      <input type="range" data-in="dT" min="-40" max="80" value="40" step="5" />
    </div>
    <div class="ctrl" style="display:flex; align-items:flex-end">
      <div style="font-size:.6rem; color:#7e9daa; line-height:1.6">Expansion is exaggerated<br>so it can be seen.</div>
    </div>
  </div>
  <div class="viz-actions">
    <button class="vbtn on" data-mode="fixed">Fully restrained</button>
    <button class="vbtn" data-mode="free">Free to expand</button>
    <button class="vbtn" data-act="play">▶ Animate heating</button>
    <span style="font-size:.6rem; color:#6d8b99; font-family:JetBrains Mono, monospace; margin-left:auto; align-self:center">MATERIAL</span>
    <button class="vbtn on" data-mat="steel">Steel</button>
    <button class="vbtn" data-mat="concrete">Concrete</button>
    <button class="vbtn" data-mat="aluminium">Aluminium</button>
  </div>
  <div class="viz-readout">
    <span>α = <b data-out="alpha">12 με/°C</b></span>
    <span>free δ<sub>T</sub> = <b data-out="delta">1.92 mm</b></span>
    <span>σ = <b data-out="stress">96 MPa</b></span>
    <span>P = <b data-out="force">57.6 kN</b></span>
    <span>material = <b data-out="mat">Steel</b></span>
  </div>
</div>
<p class="viz-note">Switch between <em>fully restrained</em> and <em>free to expand</em>. With the ends fixed, the bar cannot lengthen and a stress builds up; released, it expands and the stress falls to zero. The readout uses A = 600 mm² and L = 4 m. Compression is shown in warm colour, tension in cool colour.</p>

<h3>Case C — Cooling</h3>
<p>The formula is symmetric. A bar that is prevented from contracting as it cools develops tensile stress. This is why a steel pipe installed on a hot afternoon can be in tension on a cold night, and why welded rails are stress-relieved at a carefully chosen temperature: the <strong>stress-free temperature</strong>. If the rail is installed at 30 °C and later cools to 0 °C, ΔT = −30 K and the restrained stress is EαΔT = −72 MPa (tension) for steel.</p>

<h3>How large is it in practice?</h3>
<p>For steel, Eα ≈ 2.4 MPa per °C. A 40 °C swing therefore generates about 96 MPa if fully restrained — comparable to a third of the yield strength of mild steel. For a rail of area 7600 mm², the corresponding force is 730 kN, enough to buckle a track or break a fastening. For concrete, Eα ≈ 0.25 MPa per °C, so 40 °C gives only 10 MPa — but concrete is weak in tension (2–4 MPa), which is why contraction joints and reinforcement are essential.</p>

<div class="table-wrap">
<table class="tbl">
  <thead><tr><th>Structure</th><th>Restraint condition</th><th>Design response</th></tr></thead>
  <tbody>
    <tr><td>Buried steel main</td><td>Partially restrained by soil friction; fully restrained at thrust blocks</td><td>Anchor blocks, expansion loops, flexible joints</td></tr>
    <tr><td>Surface pipe between anchors</td><td>Fully restrained</td><td>Design anchors for P = AEαΔT; provide expansion joints</td></tr>
    <tr><td>Continuously welded rail</td><td>Fully restrained by fastenings</td><td>Stress-free temperature, rail expansion devices, ballast resistance</td></tr>
    <tr><td>Bridge girder</td><td>Free at one bearing, fixed at the other</td><td>Bearings sized for movement; fixed pier sized for force</td></tr>
    <tr><td>Concrete pavement</td><td>Restrained by friction and continuity</td><td>Contraction joints at regular spacing; reinforcement</td></tr>
    <tr><td>Mass concrete wall</td><td>Restrained by foundation</td><td>Pour in lifts, cooling pipes, minimum reinforcement</td></tr>
  </tbody>
</table>
</div>

<figure>
<svg viewBox="0 0 720 300" role="img" aria-labelledby="fig2-4t">
  <title id="fig2-4t">Free thermal expansion produces no stress; fully restrained expansion produces compressive stress</title>
  <defs>
    <marker id="ar2d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
    <marker id="ar2e" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#0f4c66"/></marker>
    <pattern id="hat2w" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#9fb0b5" stroke-width="1.5"/></pattern>
  </defs>

  <!-- Panel A: free -->
  <text x="40" y="34" font-size="13" fill="#0f4c66">(a) Free to expand — no stress</text>
  <!-- bar -->
  <rect x="70" y="70" width="240" height="46" fill="#e9f2f5" stroke="#0f4c66" stroke-width="1.6"/>
  <!-- ghost expansion -->
  <rect x="70" y="70" width="280" height="46" fill="none" stroke="#c07429" stroke-width="1.4" stroke-dasharray="5 4"/>
  <line x1="310" y1="93" x2="350" y2="93" stroke="#c07429" stroke-width="1.6" marker-end="url(#ar2d)"/>
  <text x="316" y="84" font-size="11" fill="#a8661f">δ_T = αΔT L</text>
  <text x="70" y="142" font-size="11" fill="#5e707d">Strain = αΔT</text>
  <text x="190" y="142" font-size="11" fill="#5e707d">Stress = 0</text>

  <!-- Panel B: restrained -->
  <text x="400" y="34" font-size="13" fill="#0f4c66">(b) Fully restrained — compressive stress</text>
  <!-- walls -->
  <rect x="410" y="60" width="16" height="70" fill="url(#hat2w)" stroke="#8fa2a8"/>
  <rect x="634" y="60" width="16" height="70" fill="url(#hat2w)" stroke="#8fa2a8"/>
  <!-- bar -->
  <rect x="426" y="72" width="208" height="46" fill="#f0d9c8" stroke="#b06a3a" stroke-width="1.6"/>
  <!-- force arrows -->
  <line x1="400" y1="95" x2="424" y2="95" stroke="#0f4c66" stroke-width="1.8" marker-end="url(#ar2e)"/>
  <line x1="660" y1="95" x2="636" y2="95" stroke="#0f4c66" stroke-width="1.8" marker-end="url(#ar2e)"/>
  <text x="430" y="66" font-size="11" fill="#a8661f">σ = EαΔT (compression)</text>
  <text x="470" y="142" font-size="11" fill="#5e707d">Net strain = 0</text>

  <!-- bottom note -->
  <line x1="60" y1="180" x2="670" y2="180" stroke="#d9e1e4"/>
  <text x="60" y="208" font-size="12" fill="#334f5c">The two cases are related by a compatibility statement:</text>
  <text x="70" y="236" font-size="13" fill="#0f4c66">αΔT L  −  PL/(AE)  =  0</text>
  <text x="70" y="262" font-size="12" fill="#5e707d">free expansion  −  elastic shortening  =  actual movement (zero)</text>
</svg>
<figcaption><b>Figure 4.</b> Free expansion (left) and full restraint (right). The restrained case is solved by requiring the net movement to be zero; the length cancels, leaving σ = EαΔT.</figcaption>
</figure>
`
},

/* ============================================================
   SECTION 6 — Partial restraint, yielding, composite bars
   ============================================================ */
{
  id: "partial",
  title: "Partial Restraint, Yielding & Composite Thermal Stress",
  sub: "What happens when the restraint is incomplete, when one component yields, and when two bonded materials are heated together.",
  html: String.raw`
<p>Full restraint is an idealisation. Real supports yield, gaps close, and soils deform. This section treats the three situations that appear most often in examinations and in design: a gap, a yielding component, and a bonded two-material bar with no external load.</p>

<h3>1. Partial restraint — the gap problem</h3>
<p>A bar is fixed at one end and free to move at the other through a gap g before it bears on a rigid support. As the temperature rises, the bar expands freely until the gap closes; only the remaining expansion is restrained.</p>
<div class="math-block">\[ \text{If }\alpha\Delta T L\le g:\quad \sigma=0 \]</div>
<div class="math-block">\[ \text{If }\alpha\Delta T L>g:\quad \sigma=E\left(\alpha\Delta T-\frac{g}{L}\right) \tag{12} \]</div>
<p>The logic is exactly the compatibility statement: the actual movement is g, so the elastic shortening must equal the free expansion minus g. Divide by L to get the strain, multiply by E to get the stress.</p>

<div class="callout tip">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.3 1 2.1h5c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg></div>
  <div>
    <b class="co-title">Check the gap first — every time</b>
    <p>Compute the free expansion αΔT L and compare it with g. If it is smaller, the answer is zero stress, and writing the restrained formula would be wrong. This one comparison catches the commonest mistake in gap problems.</p>
  </div>
</div>

<h3>2. Yielding of one component</h3>
<p>In a compound bar, the stiffer material may reach its yield stress before the other. Once it yields, its stress cannot increase further; it carries a constant force σ_yA and any additional load must be taken by the remaining elastic material. The analysis becomes piecewise:</p>
<ol>
  <li>Solve elastically and check both stresses against their yield values.</li>
  <li>If neither yields, the elastic solution is valid.</li>
  <li>If one yields, set its stress to σ_y, use equilibrium to find the force in the other, and use compatibility to check the strain.</li>
  <li>If both yield, the member is fully plastic and can carry no additional load — the <em>plastic limit</em>.</li>
</ol>
<p>This piecewise logic is the seed of plastic analysis, developed properly in Part B. For now, the essential point is that the elastic formula (7) is valid only while every component remains elastic.</p>

<h3>3. Bonded two-material bar under temperature change</h3>
<p>Two materials are bonded along their length and heated by ΔT, with no external load. Because they must have the same final length, an internal force develops: the higher-α material is prevented from expanding as much as it wants and goes into compression; the lower-α material is stretched and goes into tension.</p>
<p>Let material 1 have the lower α and material 2 the higher α. Let P be the compressive force in material 2, equal to the tensile force in material 1. Compatibility of final lengths:</p>
<div class="math-block">\[ \alpha_1\Delta T L+\frac{PL}{A_1E_1}=\alpha_2\Delta T L-\frac{PL}{A_2E_2} \tag{13} \]</div>
<p>Rearranging:</p>
<div class="math-block">\[ \boxed{P=\frac{(\alpha_2-\alpha_1)\,\Delta T}{\dfrac{1}{A_1E_1}+\dfrac{1}{A_2E_2}}} \tag{14} \]</div>
<p>Then</p>
<div class="math-block">\[ \sigma_1=\frac{P}{A_1}\ (\text{tension}),\qquad \sigma_2=\frac{P}{A_2}\ (\text{compression}) \tag{15} \]</div>
<p>Note the structure of equation (14): the numerator is the <em>differential free expansion</em> (α₂ − α₁)ΔT, and the denominator is the <em>total flexibility</em> of the two members. It is the thermal analogue of a series spring: the differential movement is absorbed by the elastic flexibility of both materials.</p>

<div class="callout warn">
  <div class="co-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.3"/></svg></div>
  <div>
    <b class="co-title">Which material goes into compression?</b>
    <p>The one with the <strong>higher</strong> coefficient of expansion. It wants to grow more, is held back by the other, and is therefore compressed. The lower-α material is dragged along and goes into tension. If you remember this sentence, the signs take care of themselves.</p>
  </div>
</div>

<h3>4. Superposition of load and temperature</h3>
<p>When a compound member carries an external load <em>and</em> experiences a temperature change, the two effects add, provided the material remains elastic:</p>
<div class="math-block">\[ \sigma_{total}=\sigma_{mechanical}+\sigma_{thermal} \tag{16} \]</div>
<p>Use one sign convention throughout. A compressive mechanical stress and a tensile thermal stress partially cancel; two compressive stresses add. Superposition fails once yielding or cracking occurs, because the response is no longer linear.</p>

<h3>Worked illustration — bonded steel and copper</h3>
<p>A steel bar (A = 500 mm², E = 200 GPa, α = 12 × 10⁻⁶/°C) is bonded to a copper bar (A = 800 mm², E = 100 GPa, α = 17 × 10⁻⁶/°C). The assembly is heated by 50 °C with no external load.</p>
<ul>
  <li>Differential free expansion: (17 − 12) × 10⁻⁶ × 50 = 250 × 10⁻⁶.</li>
  <li>Flexibility sum: 1/(500 × 200 000) + 1/(800 × 100 000) = 1.0 × 10⁻⁸ + 1.25 × 10⁻⁸ = 2.25 × 10⁻⁸ N⁻¹.</li>
  <li>P = 250 × 10⁻⁶/2.25 × 10⁻⁸ = 11.1 kN.</li>
  <li>σ_steel = 11 111/500 = 22.2 MPa tension; σ_copper = 11 111/800 = 13.9 MPa compression.</li>
</ul>
<p>Check compatibility: copper free strain 850 × 10⁻⁶ minus elastic 138.9 × 10⁻⁶ = 711.1 × 10⁻⁶; steel free strain 600 × 10⁻⁶ plus elastic 111.1 × 10⁻⁶ = 711.1 × 10⁻⁶. Equal ✓.</p>

<figure>
<svg viewBox="0 0 720 280" role="img" aria-labelledby="fig2-5t">
  <title id="fig2-5t">Partial restraint through a gap, and a bonded two-material bar heated without external load</title>
  <defs>
    <marker id="ar2f" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#c07429"/></marker>
    <pattern id="hat2p" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#9fb0b5" stroke-width="1.5"/></pattern>
  </defs>

  <!-- Panel A: gap -->
  <text x="30" y="30" font-size="13" fill="#0f4c66">(a) Partial restraint through a gap g</text>
  <rect x="30" y="56" width="14" height="64" fill="url(#hat2p)" stroke="#8fa2a8"/>
  <rect x="44" y="70" width="220" height="36" fill="#e9f2f5" stroke="#0f4c66" stroke-width="1.5"/>
  <!-- gap -->
  <line x1="264" y1="64" x2="264" y2="112" stroke="#c07429" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="300" y1="64" x2="300" y2="112" stroke="#c07429" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="264" y1="80" x2="298" y2="80" stroke="#c07429" stroke-width="1.4" marker-end="url(#ar2f)"/>
  <text x="272" y="74" font-size="11" fill="#a8661f">g</text>
  <rect x="300" y="56" width="14" height="64" fill="url(#hat2p)" stroke="#8fa2a8"/>
  <text x="44" y="140" font-size="11" fill="#5e707d">Free expansion first; stress only after the gap closes.</text>

  <!-- Panel B: bonded composite -->
  <text x="380" y="30" font-size="13" fill="#0f4c66">(b) Bonded bars heated — self-equilibrating stress</text>
  <!-- lower alpha steel -->
  <rect x="400" y="58" width="230" height="26" fill="#d9c3a3" stroke="#b58a4e" stroke-width="1.4"/>
  <text x="515" y="76" text-anchor="middle" font-size="11" fill="#6b4d22">Steel (lower α) → tension</text>
  <!-- higher alpha copper -->
  <rect x="400" y="88" width="230" height="26" fill="#e8c9a8" stroke="#a86f3a" stroke-width="1.4"/>
  <text x="515" y="106" text-anchor="middle" font-size="11" fill="#7a4a1f">Copper (higher α) → compression</text>
  <!-- arrows -->
  <line x1="390" y1="71" x2="398" y2="71" stroke="#0f4c66" stroke-width="1.6" marker-end="url(#ar2e)"/>
  <line x1="640" y1="71" x2="632" y2="71" stroke="#0f4c66" stroke-width="1.6" marker-end="url(#ar2e)"/>
  <line x1="398" y1="101" x2="390" y2="101" stroke="#0f4c66" stroke-width="1.6" marker-end="url(#ar2e)"/>
  <line x1="632" y1="101" x2="640" y2="101" stroke="#0f4c66" stroke-width="1.6" marker-end="url(#ar2e)"/>
  <text x="400" y="140" font-size="11" fill="#5e707d">Equal and opposite internal forces; net external force = 0.</text>

  <!-- equation band -->
  <line x1="30" y1="172" x2="690" y2="172" stroke="#d9e1e4"/>
  <text x="30" y="200" font-size="12" fill="#334f5c">Gap:</text>
  <text x="80" y="200" font-size="13" fill="#0f4c66">σ = E(αΔT − g/L)   if   αΔT L &gt; g</text>
  <text x="30" y="230" font-size="12" fill="#334f5c">Composite:</text>
  <text x="120" y="230" font-size="13" fill="#0f4c66">P = (α₂ − α₁)ΔT / [1/(A₁E₁) + 1/(A₂E₂)]</text>
  <text x="30" y="258" font-size="11" fill="#5e707d">Both are compatibility statements: the actual movement, not the free movement, is what the elastic deformation must match.</text>
</svg>
<figcaption><b>Figure 5.</b> Partial restraint through a gap (a), and a bonded two-material bar heated with no external load (b). In (b) the higher-α material is compressed and the lower-α material is tensioned.</figcaption>
</figure>
`
}
);
