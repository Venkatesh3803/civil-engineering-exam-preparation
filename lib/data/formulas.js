/* ============================================================
   FORMULA BANK — verified SI formulas
   Fields: id, topicId, group, name, eq (LaTeX), vars, cond, tags
   ============================================================ */

window.FORMULAS = [
  /* ---- Axial stress & strain ---- */
  {
    id: "F1.1", topicId: "som-01", group: "Axial stress & strain",
    name: "Normal (direct) stress",
    eq: "\\sigma=\\frac{P}{A}",
    vars: "<b>σ</b> normal stress (N/m² or Pa) · <b>P</b> axial force (N) · <b>A</b> cross-sectional area (m²)",
    cond: "Uniform section, axial load through centroid, uniform material. Valid away from load application points (St. Venant).",
    tags: ["stress", "axial"]
  },
  {
    id: "F1.2", topicId: "som-01", group: "Axial stress & strain",
    name: "Engineering strain",
    eq: "\\varepsilon=\\frac{\\delta}{L}",
    vars: "<b>ε</b> strain (dimensionless) · <b>δ</b> change in length (m) · <b>L</b> original length (m)",
    cond: "Small deformations; uniform strain over the gauge length.",
    tags: ["strain"]
  },
  {
    id: "F1.3", topicId: "som-01", group: "Axial stress & strain",
    name: "Hooke's law (uniaxial)",
    eq: "\\sigma=E\\varepsilon",
    vars: "<b>E</b> Young's modulus (Pa) — slope of the linear σ–ε region",
    cond: "Linearly elastic, isotropic, isothermal behaviour; stress below the proportional limit.",
    tags: ["hooke", "elasticity"]
  },
  {
    id: "F1.4", topicId: "som-01", group: "Axial stress & strain",
    name: "Axial deformation (prismatic bar)",
    eq: "\\delta=\\frac{PL}{AE}",
    vars: "<b>δ</b> elongation (m) · <b>P</b> axial force (N) · <b>L</b> length (m) · <b>A</b> area (m²) · <b>E</b> modulus (Pa)",
    cond: "Constant P, A, E along the length; linear elastic; self-weight neglected.",
    tags: ["deformation", "elongation"]
  },
  {
    id: "F1.5", topicId: "som-01", group: "Axial stress & strain",
    name: "Axial stiffness",
    eq: "k=\\frac{AE}{L}=\\frac{P}{\\delta}",
    vars: "<b>k</b> stiffness (N/m) · <b>AE</b> axial rigidity (N)",
    cond: "Prismatic, elastic bar. Bars in parallel share load in proportion to stiffness.",
    tags: ["stiffness"]
  },
  {
    id: "F1.6", topicId: "som-01", group: "Axial stress & strain",
    name: "Variable / stepped section",
    eq: "\\delta=\\sum_i \\frac{P_i L_i}{A_i E_i}\\;\\;\\text{or}\\;\\;\\delta=\\int_0^L\\frac{P(x)\\,dx}{A(x)E}",
    vars: "<b>i</b> segment index. Use the internal force in each segment (sign convention: tension +).",
    cond: "Each segment prismatic; loads applied at nodes; small strains.",
    tags: ["stepped", "series"]
  },
  {
    id: "F1.7", topicId: "som-01", group: "Axial stress & strain",
    name: "True strain",
    eq: "\\varepsilon_t=\\ln\\!\\left(\\frac{L}{L_0}\\right)",
    vars: "<b>L</b> instantaneous length · <b>L₀</b> original length",
    cond: "Large deformations, metal forming. Equals engineering strain only for very small ε.",
    tags: ["true strain"]
  },
  {
    id: "F1.8", topicId: "som-01", group: "Axial stress & strain",
    name: "Elongation under self-weight",
    eq: "\\delta=\\frac{\\rho g L^2}{2E}=\\frac{WL}{2AE}",
    vars: "<b>ρ</b> density (kg/m³) · <b>W</b> total weight (N)",
    cond: "Uniform hanging bar of constant section, fixed at top; integration of P(x) = ρgA(L−x).",
    tags: ["self weight"]
  },

  /* ---- Elastic constants ---- */
  {
    id: "F1.9", topicId: "som-01", group: "Elastic constants",
    name: "Poisson's ratio",
    eq: "\\mu=-\\frac{\\varepsilon_{lat}}{\\varepsilon_{long}}",
    vars: "<b>μ</b> (or ν) Poisson's ratio, dimensionless · ε_lat lateral strain · ε_long axial strain",
    cond: "Uniaxial loading, isotropic material. Negative sign makes μ positive for extension.",
    tags: ["poisson"]
  },
  {
    id: "F1.10", topicId: "som-01", group: "Elastic constants",
    name: "Volumetric strain (uniaxial)",
    eq: "e=\\frac{\\Delta V}{V}=\\varepsilon(1-2\\mu)",
    vars: "<b>e</b> volumetric strain · <b>ε</b> axial strain",
    cond: "Small strains, isotropic material, uniaxial stress state.",
    tags: ["volumetric"]
  },
  {
    id: "F1.11", topicId: "som-01", group: "Elastic constants",
    name: "E–G relation",
    eq: "G=\\frac{E}{2(1+\\mu)}",
    vars: "<b>G</b> shear modulus (Pa) · <b>E</b> Young's modulus · <b>μ</b> Poisson's ratio",
    cond: "Isotropic, linearly elastic material.",
    tags: ["elastic constants"]
  },
  {
    id: "F1.12", topicId: "som-01", group: "Elastic constants",
    name: "E–K relation",
    eq: "K=\\frac{E}{3(1-2\\mu)}\\quad\\Longleftrightarrow\\quad E=3K(1-2\\mu)",
    vars: "<b>K</b> bulk modulus (Pa)",
    cond: "Isotropic material. As μ → 0.5, K → ∞ (incompressible: rubber).",
    tags: ["bulk"]
  },
  {
    id: "F1.13", topicId: "som-01", group: "Elastic constants",
    name: "Combined relation",
    eq: "E=\\frac{9KG}{3K+G}",
    vars: "Any two constants determine the third for an isotropic material.",
    cond: "Isotropic elasticity. Independent constants: 2 (E, μ) or (E, G) or (K, G).",
    tags: ["elastic constants"]
  },
  {
    id: "F1.14", topicId: "som-01", group: "Elastic constants",
    name: "Poisson's ratio from E and G",
    eq: "\\mu=\\frac{E}{2G}-1",
    vars: "Useful when G is measured directly (torsion test).",
    cond: "Isotropic material.",
    tags: ["poisson"]
  },

  /* ---- Strain energy ---- */
  {
    id: "F1.15", topicId: "som-01", group: "Strain energy",
    name: "Strain energy — axial",
    eq: "U=\\frac{P^2L}{2AE}=\\frac{\\sigma^2}{2E}\\,V",
    vars: "<b>U</b> strain energy (J) · <b>V = AL</b> volume (m³)",
    cond: "Linear elastic bar, constant axial force.",
    tags: ["strain energy"]
  },
  {
    id: "F1.16", topicId: "som-01", group: "Strain energy",
    name: "Modulus of resilience",
    eq: "u_r=\\frac{\\sigma_y^2}{2E}",
    vars: "<b>u_r</b> energy per unit volume at yield (J/m³)",
    cond: "Uniaxial loading up to yield; measures elastic energy storage capacity.",
    tags: ["resilience"]
  },
  {
    id: "F1.17", topicId: "som-01", group: "Strain energy",
    name: "Modulus of toughness",
    eq: "u_t=\\int_0^{\\varepsilon_f}\\sigma\\,d\\varepsilon",
    vars: "Area under the full stress–strain curve to fracture.",
    cond: "Obtained graphically or numerically; not a simple closed form.",
    tags: ["toughness"]
  },

  /* ============================================================
     TOPIC som-02 — Compound bars & temperature stresses
     ============================================================ */

  /* ---- Compound bars ---- */
  {
    id: "F2.1", topicId: "som-02", group: "Compound bars",
    name: "Equilibrium of parallel members",
    eq: "P=\\sum_{i=1}^{n} P_i=\\sum_{i=1}^{n}\\sigma_i A_i",
    vars: "<b>P</b> total axial load · <b>Pᵢ</b> force in member i · <b>Aᵢ</b> its area",
    cond: "Members arranged in parallel so they share the same load; end plates remain plane.",
    tags: ["equilibrium", "compound"]
  },
  {
    id: "F2.2", topicId: "som-02", group: "Compound bars",
    name: "Compatibility (equal deformation)",
    eq: "\\delta_1=\\delta_2=\\cdots=\\delta_n"
      + "\\quad\\Longrightarrow\\quad \\varepsilon_1=\\varepsilon_2=\\cdots=\\varepsilon_n",
    vars: "<b>δᵢ</b> elongation of member i over the common length; <b>εᵢ</b> its strain",
    cond: "Rigid end plates, bonding or keying prevents slip. No relative movement at the interface.",
    tags: ["compatibility"]
  },
  {
    id: "F2.3", topicId: "som-02", group: "Compound bars",
    name: "Load share ratio",
    eq: "\\frac{P_1}{P_2}=\\frac{A_1E_1}{A_2E_2}",
    vars: "Load follows axial rigidity AE. A stiffer member attracts a larger share.",
    cond: "Parallel members of equal length under equal strain; linear elastic.",
    tags: ["load share", "stiffness"]
  },
  {
    id: "F2.4", topicId: "som-02", group: "Compound bars",
    name: "Stress ratio (same strain)",
    eq: "\\frac{\\sigma_1}{\\sigma_2}=\\frac{E_1}{E_2}",
    vars: "Stresses are proportional to moduli when strains are equal.",
    cond: "Parallel elastic members; both remain in the linear range.",
    tags: ["stress ratio"]
  },
  {
    id: "F2.5", topicId: "som-02", group: "Compound bars",
    name: "Composite stress via modular ratio",
    eq: "\\sigma_c=\\frac{P}{A_c+m A_s},\\qquad \\sigma_s=m\\,\\sigma_c,\\qquad m=\\frac{E_s}{E_c}",
    vars: "<b>m</b> modular ratio · <b>A_c</b> concrete area · <b>A_s</b> steel area",
    cond: "Two materials bonded and loaded in parallel; elastic, no slip, no cracking.",
    tags: ["modular ratio", "composite"]
  },
  {
    id: "F2.6", topicId: "som-02", group: "Compound bars",
    name: "General compound-bar stress",
    eq: "\\sigma_i=\\frac{E_i\\,P}{\\sum_j A_jE_j}",
    vars: "Stress in any member i of an n-material parallel bar carrying total load P.",
    cond: "All members share the same strain; linear elastic. Satisfies equilibrium and compatibility simultaneously.",
    tags: ["compound", "general"]
  },
  {
    id: "F2.7", topicId: "som-02", group: "Compound bars",
    name: "Transformed (equivalent) area",
    eq: "A_{eq}=A_c+m A_s=\\sum_j \\frac{E_j}{E_{ref}}A_j",
    vars: "<b>A_eq</b> area of the reference material that would carry the same load at the same strain",
    cond: "Used to convert a composite section to a single material for stress calculation.",
    tags: ["transformed section"]
  },
  {
    id: "F2.8", topicId: "som-02", group: "Compound bars",
    name: "Modular ratio",
    eq: "m=\\frac{E_s}{E_c}\\;(\\text{steel to concrete})",
    vars: "Dimensionless ratio of moduli. For steel/concrete typically 6–10; IS 456 uses m = 280/(3σ_cbc).",
    cond: "Linear elastic (working stress) analysis of composite sections.",
    tags: ["modular ratio"]
  },

  /* ---- Temperature stress ---- */
  {
    id: "F2.9", topicId: "som-02", group: "Temperature stress",
    name: "Free thermal expansion",
    eq: "\\delta_T=\\alpha\\,\\Delta T\\,L",
    vars: "<b>α</b> coefficient of thermal expansion (1/K) · <b>ΔT</b> change in temperature · <b>L</b> original length",
    cond: "Unrestrained member. Produces deformation but zero stress.",
    tags: ["thermal", "free expansion"]
  },
  {
    id: "F2.10", topicId: "som-02", group: "Temperature stress",
    name: "Fully restrained thermal stress",
    eq: "\\sigma=E\\,\\alpha\\,\\Delta T",
    vars: "<b>σ</b> thermal stress (Pa). Heating (ΔT &gt; 0) gives compression; cooling gives tension.",
    cond: "Both ends fully fixed, no initial stress, elastic. The length cancels — stress is independent of L.",
    tags: ["thermal", "restraint"]
  },
  {
    id: "F2.11", topicId: "som-02", group: "Temperature stress",
    name: "Restrained thermal force",
    eq: "P=A E\\,\\alpha\\,\\Delta T",
    vars: "<b>P</b> force the supports must provide (N) · <b>A</b> cross-sectional area",
    cond: "Fully restrained bar. Force grows with area; stress does not.",
    tags: ["thermal", "force"]
  },
  {
    id: "F2.12", topicId: "som-02", group: "Temperature stress",
    name: "Partial restraint (gap)",
    eq: "\\sigma=\\begin{cases}0, & \\alpha\\Delta T L\\le g\\\\ E\\!\\left(\\alpha\\Delta T-\\dfrac{g}{L}\\right), & \\alpha\\Delta T L>g\\end{cases}",
    vars: "<b>g</b> available gap (m). The bar expands freely through g, then is restrained for the remainder.",
    cond: "One end free to move through a gap before bearing on a rigid support.",
    tags: ["thermal", "partial restraint", "gap"]
  },
  {
    id: "F2.13", topicId: "som-02", group: "Temperature stress",
    name: "Composite bar under temperature change",
    eq: "P=\\frac{(\\alpha_2-\\alpha_1)\\,\\Delta T}{\\dfrac{1}{A_1E_1}+\\dfrac{1}{A_2E_2}}",
    vars: "<b>P</b> internal force (compression in the higher-α member, tension in the lower-α member)",
    cond: "Two bonded members, no external load, uniform ΔT. Derived from equal final lengths.",
    tags: ["thermal", "composite"]
  },
  {
    id: "F2.14", topicId: "som-02", group: "Temperature stress",
    name: "Superposition of load and temperature",
    eq: "\\sigma_{total}=\\sigma_{mechanical}+\\sigma_{thermal}",
    vars: "Add the stress produced by external load to the stress produced by restrained thermal strain.",
    cond: "Linear elastic behaviour; results are added algebraically with a consistent sign convention.",
    tags: ["superposition"]
  },
  {
    id: "F2.15", topicId: "som-02", group: "Temperature stress",
    name: "Expansion-joint gap",
    eq: "g\\ge \\alpha\\,\\Delta T\\,L",
    vars: "<b>g</b> minimum gap so that no thermal stress develops",
    cond: "Design of pipeline anchors, bridge bearings and rail joints.",
    tags: ["design", "expansion joint"]
  },

  /* ---- Beam diagrams (Topic som-03) ---- */
  {
    id: "F3.1", topicId: "som-03", group: "Shear force & bending moment",
    name: "Shear force at a section",
    eq: "V(x)=\\sum F_{y,\\text{left}}",
    vars: "<b>V</b> shear force (N) · algebraic sum of transverse forces to the left of the section, upward positive",
    cond: "Sign convention of this module. From the right side, reverse the sign of the sum.",
    tags: ["shear force", "definition"]
  },
  {
    id: "F3.2", topicId: "som-03", group: "Shear force & bending moment",
    name: "Bending moment at a section",
    eq: "M(x)=\\sum F_{y,i}\\,\\bigl(x-x_i\\bigr)",
    vars: "<b>M</b> bending moment (N·m) · <b>x_i</b> position of each force to the left of the section",
    cond: "Sagging positive, hogging negative. Applied couples contribute their own value at their location.",
    tags: ["bending moment", "definition", "sagging"]
  },
  {
    id: "F3.3", topicId: "som-03", group: "Differential relations",
    name: "Load–shear relation",
    eq: "\\frac{dV}{dx}=-w",
    vars: "<b>w</b> downward load intensity (N/m) · <b>V</b> shear force",
    cond: "Differential equilibrium of a beam element. A downward UDL makes the shear decrease linearly.",
    tags: ["differential", "shear"]
  },
  {
    id: "F3.4", topicId: "som-03", group: "Differential relations",
    name: "Shear–moment relation",
    eq: "\\frac{dM}{dx}=V",
    vars: "<b>M</b> bending moment · slope of the BMD equals the shear force",
    cond: "The bending moment is maximum where V = 0 or changes sign. A point load gives a kink in the BMD.",
    tags: ["differential", "bending moment"]
  },
  {
    id: "F3.5", topicId: "som-03", group: "Differential relations",
    name: "Curvature relation",
    eq: "\\frac{d^2M}{dx^2}=-w",
    vars: "Second derivative of the bending-moment diagram",
    cond: "Constant w gives a parabolic BMD; linear w gives a cubic BMD.",
    tags: ["differential", "parabola"]
  },
  {
    id: "F3.6", topicId: "som-03", group: "Differential relations",
    name: "Area under the shear diagram",
    eq: "M_2-M_1=\\int_{x_1}^{x_2}V\\,dx",
    vars: "Change in bending moment between two sections equals the area of the SFD between them",
    cond: "Quick check of any BMD. A point load is a jump in V; a couple is a jump in M.",
    tags: ["area method", "check"]
  },
  {
    id: "F3.7", topicId: "som-03", group: "Standard beams",
    name: "SSB — central point load",
    eq: "R_A=R_B=\\frac{W}{2},\\qquad M_{\\max}=\\frac{WL}{4}",
    vars: "<b>W</b> central load (N) · <b>L</b> span (m)",
    cond: "Simply supported beam, load at midspan. The shear jumps by W at the load; Mmax is sagging at midspan.",
    tags: ["simply supported", "central load"]
  },
  {
    id: "F3.8", topicId: "som-03", group: "Standard beams",
    name: "SSB — offset point load",
    eq: "R_A=\\frac{Wb}{L},\\qquad R_B=\\frac{Wa}{L},\\qquad M_{\\max}=\\frac{Wab}{L}",
    vars: "<b>a</b> distance from A to the load · <b>b = L − a</b> distance to B",
    cond: "Maximum moment is directly under the load, not at midspan. a + b = L.",
    tags: ["simply supported", "offset load"]
  },
  {
    id: "F3.9", topicId: "som-03", group: "Standard beams",
    name: "SSB — full-span UDL",
    eq: "R_A=R_B=\\frac{wL}{2},\\qquad M_{\\max}=\\frac{wL^2}{8}",
    vars: "<b>w</b> load intensity (N/m) · <b>L</b> span (m)",
    cond: "Shear is zero at midspan; the BMD is a sagging parabola.",
    tags: ["simply supported", "udl"]
  },
  {
    id: "F3.10", topicId: "som-03", group: "Standard beams",
    name: "Cantilever — end point load",
    eq: "V=W,\\qquad M_{\\max}=-WL",
    vars: "<b>W</b> end load · <b>L</b> length; shear is constant along the beam",
    cond: "Fixed at one end, free at the other. The moment is hogging and largest at the fixed end.",
    tags: ["cantilever", "point load", "hogging"]
  },
  {
    id: "F3.11", topicId: "som-03", group: "Standard beams",
    name: "Cantilever — UDL",
    eq: "V_{\\max}=wL,\\qquad M_{\\max}=-\\frac{wL^2}{2}",
    vars: "<b>w</b> load intensity · <b>L</b> length; moment parabola measured from the free end, M = −wx²/2",
    cond: "Top fibres at the fixed end are in tension; main steel goes at the top near the support.",
    tags: ["cantilever", "udl", "hogging"]
  },
  {
    id: "F3.12", topicId: "som-03", group: "Standard beams",
    name: "SSB — triangular load (0 → w0)",
    eq: "M_{\\max}=\\frac{2}{9\\sqrt{3}}\\,w_0L^2\\approx0.0642\\,w_0L^2",
    vars: "<b>w0</b> maximum intensity at the right support · reactions w0L/6 (light end) and w0L/3 (heavy end)",
    cond: "Maximum moment at x = L/√3 ≈ 0.577L from the light end, where the shear is zero.",
    tags: ["simply supported", "triangular load"]
  },

  /* ---- Stress transformation & principal stresses (Topic som-04) ---- */
  {
    id: "F4.1", topicId: "som-04", group: "Stress transformation",
    name: "Normal stress on an inclined plane",
    eq: "\\sigma_{x'}=C+A\\cos2\\theta+\\tau_{xy}\\sin2\\theta",
    vars: "<b>C</b> = (σx+σy)/2 · <b>A</b> = (σx−σy)/2 · <b>θ</b> CCW from x to the plane normal x′",
    cond: "Plane stress; tension positive; τxy positive on +x face in +y direction.",
    tags: ["transformation", "sigma x prime"]
  },
  {
    id: "F4.2", topicId: "som-04", group: "Stress transformation",
    name: "Normal stress on the perpendicular plane",
    eq: "\\sigma_{y'}=C-A\\cos2\\theta-\\tau_{xy}\\sin2\\theta",
    vars: "Stress on the plane at θ + 90°",
    cond: "With F4.1, satisfies the invariant σx′ + σy′ = σx + σy.",
    tags: ["transformation", "sigma y prime"]
  },
  {
    id: "F4.3", topicId: "som-04", group: "Stress transformation",
    name: "Shear stress on an inclined plane",
    eq: "\\tau_{x'y'}=-A\\sin2\\theta+\\tau_{xy}\\cos2\\theta",
    vars: "<b>τx′y′</b> shear on the θ-plane, positive in the +y′ direction",
    cond: "Zero exactly on the principal planes (F4.5). Sign follows the stated convention.",
    tags: ["transformation", "shear"]
  },
  {
    id: "F4.4", topicId: "som-04", group: "Stress transformation",
    name: "Stress invariant",
    eq: "\\sigma_{x'}+\\sigma_{y'}=\\sigma_x+\\sigma_y=2C",
    vars: "Sum of normal stresses on any two perpendicular planes",
    cond: "Use as an arithmetic check on every transformation and principal-stress answer.",
    tags: ["invariant", "check"]
  },
  {
    id: "F4.5", topicId: "som-04", group: "Principal stresses",
    name: "Principal plane direction",
    eq: "\\tan2\\theta_p=\\frac{2\\tau_{xy}}{\\sigma_x-\\sigma_y}",
    vars: "<b>θp</b> angle to the σ1 plane (the other principal plane is at θp + 90°)",
    cond: "Prefer θp = ½·atan2(2τxy, σx−σy) so the σ1 quadrant is correct.",
    tags: ["principal plane", "theta p"]
  },
  {
    id: "F4.6", topicId: "som-04", group: "Principal stresses",
    name: "Principal stresses",
    eq: "\\sigma_{1,2}=C\\pm R,\\qquad R=\\sqrt{A^2+\\tau_{xy}^2}",
    vars: "<b>σ1</b> major and <b>σ2</b> minor principal stress; <b>R</b> radius of Mohr's circle",
    cond: "Shear stress is zero on both principal planes. σ1 + σ2 = 2C.",
    tags: ["principal stresses", "sigma1 sigma2"]
  },
  {
    id: "F4.7", topicId: "som-04", group: "Principal stresses",
    name: "Maximum in-plane shear stress",
    eq: "\\tau_{\\text{in-plane},\\max}=\\pm R",
    vars: "Acts at θp ± 45°, where the normal stress equals C",
    cond: "Largest shear obtainable by rotating within the element plane.",
    tags: ["maximum shear", "in-plane"]
  },
  {
    id: "F4.8", topicId: "som-04", group: "Principal stresses",
    name: "Maximum-shear plane direction",
    eq: "\\theta_s=\\theta_p\\pm45^\\circ",
    vars: "<b>θs</b> planes of maximum in-plane shear",
    cond: "One gives +R, the other −R; state the plane with the value.",
    tags: ["maximum shear plane"]
  },
  {
    id: "F4.9", topicId: "som-04", group: "Mohr's circle",
    name: "Centre and radius of Mohr's circle",
    eq: "C=\\frac{\\sigma_x+\\sigma_y}{2},\\qquad R=\\sqrt{\\left(\\frac{\\sigma_x-\\sigma_y}{2}\\right)^2+\\tau_{xy}^2}",
    vars: "X = (σx, τxy), Y = (σy, −τxy) diametrically opposite on the circle (τ up)",
    cond: "Element rotation θ becomes 2θ on the circle (clockwise for +θ on the τ-up plot).",
    tags: ["mohr", "centre", "radius"]
  },
  {
    id: "F4.10", topicId: "som-04", group: "Mohr's circle",
    name: "Diameter of Mohr's circle",
    eq: "\\sigma_1-\\sigma_2=2R",
    vars: "Distance between the two σ-axis crossings of the circle",
    cond: "Also equals twice the maximum in-plane shear stress.",
    tags: ["mohr", "diameter"]
  },
  {
    id: "F4.11", topicId: "som-04", group: "Principal stresses",
    name: "Absolute maximum shear stress",
    eq: "\\tau_{abs}=\\frac{\\sigma_{\\max}-\\sigma_{\\min}}{2}",
    vars: "σmax, σmin taken over all three principals {σ1, σ2, 0} in plane stress",
    cond: "If σ1, σ2 share a sign, τabs is out-of-plane and exceeds R. Governs Tresca yielding.",
    tags: ["absolute maximum shear", "tresca"]
  },
  {
    id: "F4.12", topicId: "som-04", group: "Combined loading",
    name: "Shaft surface element (bending + torsion)",
    eq: "\\sigma=\\frac{32M}{\\pi d^3},\\quad \\tau=\\frac{16T}{\\pi d^3},\\quad \\sigma_{1,2}=\\frac{\\sigma}{2}\\pm\\sqrt{\\left(\\frac{\\sigma}{2}\\right)^2+\\tau^2}",
    vars: "<b>σ</b> surface bending stress · <b>τ</b> surface torsional shear · <b>d</b> solid shaft diameter",
    cond: "tan 2θp = 2τ/σ. σ1 tensile, σ2 compressive, so τabs = R (in-plane governs).",
    tags: ["shaft", "combined loading", "bending torsion"]
  }
];
