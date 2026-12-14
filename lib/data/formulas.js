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
  },

  /* ---- Shear stress distribution (Topic som-06) ---- */
  {
    id: "F6.1", topicId: "som-06", group: "Shear stress formula",
    name: "Shear stress at a level",
    eq: "\\tau=\\frac{VQ}{Ib}",
    vars: "<b>V</b> shear force · <b>Q</b> first moment of area on one side of the level · <b>I</b> second moment about NA · <b>b</b> width AT the level",
    cond: "Linear elastic bending. Maximum at the NA for standard sections; zero at free surfaces.",
    tags: ["shear stress", "VQ/Ib"]
  },
  {
    id: "F6.2", topicId: "som-06", group: "Shear stress formula",
    name: "Shear flow",
    eq: "q=\\frac{VQ}{I}",
    vars: "<b>q</b> longitudinal shear force per unit length (N/mm) along the level/interface",
    cond: "Continuous across width changes; τ = q/b on either side. Sizes welds, nails, studs.",
    tags: ["shear flow", "welds", "fasteners"]
  },
  {
    id: "F6.3", topicId: "som-06", group: "Shear stress formula",
    name: "First moment Q",
    eq: "Q=A'\\bar{y}'",
    vars: "<b>A′</b> area on one side of the level · <b>ȳ′</b> distance of its centroid from the NA",
    cond: "Use the smaller/easier side (above or below the level); both give the same Q.",
    tags: ["first moment", "Q"]
  },
  {
    id: "F6.4", topicId: "som-06", group: "Shear stress formula",
    name: "Average shear stress",
    eq: "\\tau_{avg}=\\frac{V}{A}",
    vars: "<b>V</b> shear force · <b>A</b> total cross-sectional area",
    cond: "First estimate only. True maximum exceeds it by the section shape factor.",
    tags: ["average shear"]
  },
  {
    id: "F6.5", topicId: "som-06", group: "Standard sections",
    name: "Rectangle — parabolic distribution",
    eq: "\\tau_{\\max}=\\frac{3}{2}\\frac{V}{A}=\\frac{3V}{2bd},\\qquad \\tau(y)=\\tau_{\\max}\\left(1-\\frac{4y^2}{d^2}\\right)",
    vars: "<b>b, d</b> width and depth · <b>y</b> distance from the neutral axis",
    cond: "Zero at top/bottom fibres; τ = τavg at |y| = d/(2√3).",
    tags: ["rectangle", "parabola"]
  },
  {
    id: "F6.6", topicId: "som-06", group: "Standard sections",
    name: "Circle — maximum shear",
    eq: "\\tau_{\\max}=\\frac{4}{3}\\frac{V}{A}",
    vars: "<b>A</b> circular area · maximum at the centre (NA)",
    cond: "Zero at the top and bottom points of the circle.",
    tags: ["circle", "4/3 rule"]
  },
  {
    id: "F6.7", topicId: "som-06", group: "Standard sections",
    name: "I-section web maximum",
    eq: "\\tau_{\\max}=\\frac{VQ_{NA}}{I\\,t_w}",
    vars: "<b>QNA</b> first moment of half the section · <b>tw</b> web thickness",
    cond: "Web carries ≈93% of V. V/A is NOT the design stress for I-sections.",
    tags: ["I-section", "web", "maximum shear"]
  },
  {
    id: "F6.8", topicId: "som-06", group: "Standard sections",
    name: "Junction stress jump",
    eq: "\\frac{\\tau_{web}}{\\tau_{flange}}=\\frac{b_f}{t_w},\\qquad q\\ \\text{continuous}",
    vars: "<b>bf</b> flange width · <b>tw</b> web thickness at the same junction level",
    cond: "Same Q on both sides; τ jumps inversely with width while q = VQ/I does not.",
    tags: ["junction", "jump"]
  },
  {
    id: "F6.9", topicId: "som-06", group: "Built-up members",
    name: "Fastener spacing from shear flow",
    eq: "s=\\frac{F}{q}=\\frac{FI}{VQ}",
    vars: "<b>F</b> resistance of one fastener (or group) per section · <b>s</b> spacing along the beam",
    cond: "Q is the first moment of the piece being held on (e.g. one plank, a cover plate, slab).",
    tags: ["spacing", "fasteners", "shear flow"]
  },
  {
    id: "F6.10", topicId: "som-06", group: "Built-up members",
    name: "Rectangle Q at the neutral axis",
    eq: "Q_{NA}=\\frac{bd^2}{8}",
    vars: "Half-area (bd/2) × centroid distance (d/4) from the NA",
    cond: "Shortcut for rectangle NA shear stress and flow.",
    tags: ["rectangle", "Q NA", "shortcut"]
  },
  {
    id: "F6.11", topicId: "som-06", group: "Shear stress formula",
    name: "Complementary (horizontal) shear",
    eq: "\\tau_{xy}=\\tau_{yx}",
    vars: "Vertical shear on the cross-section equals horizontal shear on the longitudinal plane at the same point",
    cond: "Element moment equilibrium (Topic som-04). The longitudinal value is what interfaces transmit.",
    tags: ["complementary shear", "horizontal shear"]
  },
  {
    id: "F6.12", topicId: "som-06", group: "Standard sections",
    name: "Rectangle level where τ = τavg",
    eq: "|y|=\\frac{d}{2\\sqrt{3}}\\approx0.289\\,d\\ \\text{from the NA}",
    vars: "<b>d</b> section depth · <b>y</b> distance from the neutral axis",
    cond: "Independent of V. Inside this level τ exceeds the average; outside, it is below.",
    tags: ["rectangle", "average level"]
  },

  /* ---- Theory of bending (Topic som-05) ---- */
  {
    id: "F5.1", topicId: "som-05", group: "Flexure formula",
    name: "Bending stress (flexure formula)",
    eq: "\\sigma=\\frac{My}{I}",
    vars: "<b>M</b> bending moment · <b>y</b> distance from the neutral axis · <b>I</b> second moment about the NA",
    cond: "Linear elastic, plane sections remain plane. Sagging: compression above NA, tension below.",
    tags: ["flexure", "bending stress"]
  },
  {
    id: "F5.2", topicId: "som-05", group: "Flexure formula",
    name: "Extreme-fibre stress & section modulus",
    eq: "\\sigma_{\\max}=\\frac{M}{Z},\\qquad Z=\\frac{I}{y_{\\max}}",
    vars: "<b>Z</b> elastic section modulus (mm³) · <b>ymax</b> NA to farthest fibre",
    cond: "Unsymmetric sections have two Z values (top/bottom) — check both fibres.",
    tags: ["section modulus", "sigma max"]
  },
  {
    id: "F5.3", topicId: "som-05", group: "Flexure formula",
    name: "Curvature",
    eq: "\\kappa=\\frac{1}{\\rho}=\\frac{M}{EI}",
    vars: "<b>ρ</b> radius of curvature · <b>EI</b> flexural rigidity",
    cond: "Seed of the elastic-curve equation EI y″ = M (Module som-09).",
    tags: ["curvature", "EI"]
  },
  {
    id: "F5.4", topicId: "som-05", group: "Flexure formula",
    name: "Bending strain",
    eq: "\\varepsilon=\\frac{y}{\\rho}",
    vars: "<b>ε</b> longitudinal strain at distance y from the NA",
    cond: "Zero at the NA; linear in y (plane sections remain plane).",
    tags: ["strain", "linear"]
  },
  {
    id: "F5.5", topicId: "som-05", group: "Flexure formula",
    name: "Neutral axis = centroid (pure bending)",
    eq: "\\int_A y\\,dA=0",
    vars: "First moment of the section about the NA vanishes",
    cond: "Homogeneous section, no axial force. Composite: centroid of transformed section.",
    tags: ["neutral axis", "centroid"]
  },
  {
    id: "F5.6", topicId: "som-05", group: "Section moduli",
    name: "Rectangle section modulus",
    eq: "Z=\\frac{bd^2}{6}",
    vars: "<b>b</b> width · <b>d</b> depth (I = bd³/12, ymax = d/2)",
    cond: "Bending about the strong (horizontal) axis.",
    tags: ["rectangle", "Z"]
  },
  {
    id: "F5.7", topicId: "som-05", group: "Section moduli",
    name: "Solid circle section modulus",
    eq: "Z=\\frac{\\pi d^3}{32}",
    vars: "<b>d</b> diameter (I = πd⁴/64, ymax = d/2)",
    cond: "Same about any diameter by symmetry.",
    tags: ["circle", "Z"]
  },
  {
    id: "F5.8", topicId: "som-05", group: "Section moduli",
    name: "Hollow circle section modulus",
    eq: "Z=\\frac{\\pi(D^4-d^4)}{32D}",
    vars: "<b>D</b> outer · <b>d</b> inner diameter",
    cond: "Efficient in bending per unit weight (material at large y).",
    tags: ["hollow circle", "Z"]
  },
  {
    id: "F5.9", topicId: "som-05", group: "Beam design",
    name: "Required section modulus (elastic design)",
    eq: "Z_{req}=\\frac{M_{\\max}}{\\sigma_{allow}}",
    vars: "<b>Mmax</b> from the BMD · <b>σallow</b> allowable bending stress",
    cond: "Select a section with Z ≥ Zreq, then verify σmax = M/Z (both fibres if unsymmetric).",
    tags: ["design", "selection"]
  },
  {
    id: "F5.10", topicId: "som-05", group: "Flexure formula",
    name: "Stress at a level (linear interpolation)",
    eq: "\\sigma(y)=\\sigma_{\\max}\\,\\frac{y}{y_{\\max}}",
    vars: "<b>y</b> distance from NA · <b>ymax</b> distance to the extreme fibre on that side",
    cond: "Zero at the NA; sign changes across it. Use the ymax of the side considered.",
    tags: ["linear stress", "level stress"]
  },
  {
    id: "F5.11", topicId: "som-05", group: "Composite sections",
    name: "Composite stress at the same level",
    eq: "\\sigma_2=m\\,\\sigma_1,\\qquad m=\\frac{E_2}{E_1}",
    vars: "<b>σ1</b> stress in reference material · <b>σ2</b> stress in transformed material at same y",
    cond: "Transformed-section method: scale widths of material 2 by m, analyse flexure, then multiply stresses.",
    tags: ["composite", "transformed", "flitched"]
  },
  {
    id: "F5.12", topicId: "som-05", group: "Section moduli",
    name: "Unsymmetric section — two moduli",
    eq: "Z_{top}=\\frac{I}{y_{top}},\\qquad Z_{bottom}=\\frac{I}{y_{bottom}}",
    vars: "<b>ytop, ybottom</b> centroid-to-fibre distances (e.g. T-section)",
    cond: "Check both fibres; the farther from the NA usually governs.",
    tags: ["T-section", "unsymmetric", "two moduli"]
  },

  /* ---- Theory of torsion (Topic som-07) ---- */
  {
    id: "F7.1", topicId: "som-07", group: "Torsion equation",
    name: "Torsion equation",
    eq: "\\frac{T}{J}=\\frac{\\tau}{r}=\\frac{G\\theta}{L}",
    vars: "<b>T</b> torque · <b>J</b> polar moment · <b>τ</b> shear stress at radius r · <b>θ</b> angle of twist (rad)",
    cond: "Circular sections, elastic (Coulomb). τ linear in r: zero at centre, max at surface.",
    tags: ["torsion equation", "T/J"]
  },
  {
    id: "F7.2", topicId: "som-07", group: "Torsion equation",
    name: "Polar moment of area",
    eq: "J_{solid}=\\frac{\\pi d^4}{32},\\qquad J_{hollow}=\\frac{\\pi(D^4-d^4)}{32}",
    vars: "<b>d</b> solid diameter · <b>D, d</b> hollow outer/inner diameters",
    cond: "J = Ix + Iy; for circles J = 2I.",
    tags: ["polar moment", "J"]
  },
  {
    id: "F7.3", topicId: "som-07", group: "Torsion equation",
    name: "Maximum shear stress (polar modulus)",
    eq: "\\tau_{\\max}=\\frac{T}{Z_p},\\qquad Z_p=\\frac{J}{r_{\\max}}",
    vars: "<b>Zp</b> polar section modulus · solid Zp = πd³/16 → τmax = 16T/(πd³)",
    cond: "Surface stress. (Bending twin: σmax = 32M/(πd³) — do not swap 16/32.)",
    tags: ["polar modulus", "tau max"]
  },
  {
    id: "F7.4", topicId: "som-07", group: "Torsion equation",
    name: "Angle of twist",
    eq: "\\theta=\\frac{TL}{GJ}",
    vars: "<b>G</b> shear modulus · <b>L</b> shaft length · <b>θ</b> in radians (convert at the end)",
    cond: "Uniform torque on a prismatic segment; sum segments for stepped shafts (series).",
    tags: ["twist", "angle"]
  },
  {
    id: "F7.5", topicId: "som-07", group: "Power & design",
    name: "Power transmission",
    eq: "P=2\\pi NT/60",
    vars: "<b>P</b> power (W) · <b>N</b> speed (rpm) · <b>T</b> torque (N·m)",
    cond: "Design entry point: P + N → T, then diameter, then twist check.",
    tags: ["power", "rpm"]
  },
  {
    id: "F7.6", topicId: "som-07", group: "Power & design",
    name: "Solid shaft design diameter",
    eq: "d^3=\\frac{16T}{\\pi\\tau_{allow}}",
    vars: "Required solid diameter from allowable shear stress",
    cond: "Adopt next size up and re-verify τ and twist (θ = TL/(GJ)).",
    tags: ["shaft design", "diameter"]
  },
  {
    id: "F7.7", topicId: "som-07", group: "Power & design",
    name: "Hollow shaft design (ratio k)",
    eq: "D^3=\\frac{16T}{\\pi\\tau_{allow}(1-k^4)},\\qquad k=\\frac{d}{D}",
    vars: "<b>D</b> outer diameter · <b>k</b> inner/outer diameter ratio",
    cond: "Check D/t local buckling limits in codes; then twist.",
    tags: ["hollow shaft", "design"]
  },
  {
    id: "F7.8", topicId: "som-07", group: "Hollow vs solid",
    name: "Equal-weight hollow advantage",
    eq: "\\frac{T_{hollow}}{T_{solid}}=\\frac{1-k^4}{(1-k^2)^{3/2}}",
    vars: "<b>k</b> = Di/Do · equal area (weight/metre), same τallow",
    cond: "2.73× at k = 0.8; 1.55× at k = 0.6. Equal-outer-diameter comparison differs — state the basis.",
    tags: ["hollow efficiency", "equal weight"]
  },
  {
    id: "F7.9", topicId: "som-07", group: "Compound shafts",
    name: "Series compound shaft",
    eq: "\\theta=\\sum_i\\frac{T L_i}{G_iJ_i}",
    vars: "Segments end-to-end carrying the same torque",
    cond: "Twists add; smallest GJ segment dominates total twist.",
    tags: ["series", "compound shaft"]
  },
  {
    id: "F7.10", topicId: "som-07", group: "Compound shafts",
    name: "Parallel compound shaft",
    eq: "T=\\left(\\sum_i G_iJ_i\\right)\\frac{\\theta}{L}",
    vars: "Bonded core + sleeve sharing the same twist",
    cond: "Torques add in proportion to each part's GJ.",
    tags: ["parallel", "compound shaft"]
  },
  {
    id: "F7.11", topicId: "som-07", group: "Torsion equation",
    name: "Shear strain under twist",
    eq: "\\gamma=\\frac{r\\theta}{L},\\qquad \\tau=G\\gamma",
    vars: "<b>γ</b> shear strain at radius r · <b>θ</b> total twist (rad)",
    cond: "Maximum γ (and τ) at the surface; zero at the centre.",
    tags: ["shear strain", "gamma"]
  },
  {
    id: "F7.12", topicId: "som-07", group: "Power & design",
    name: "Combined bending + torsion (surface element)",
    eq: "\\sigma=\\frac{32M}{\\pi d^3},\\quad \\tau=\\frac{16T}{\\pi d^3}",
    vars: "<b>σ</b> surface bending stress · <b>τ</b> surface torsional shear (solid shaft ⌀d)",
    cond: "Principals: σ/2 ± √((σ/2)²+τ²) per Topic som-04; check Tresca/von Mises.",
    tags: ["combined loading", "shaft surface"]
  },

  /* ---- Springs (Topic som-08) ---- */
  {
    id: "F8.1", topicId: "som-08", group: "Helical springs",
    name: "Spring rate",
    eq: "k=\\frac{Gd^4}{8D^3n}",
    vars: "<b>G</b> shear modulus · <b>d</b> wire diameter · <b>D</b> mean coil diameter · <b>n</b> active coils",
    cond: "Axial deflection δ = P/k. Fourth power in wire diameter dominates stiffness.",
    tags: ["spring rate", "stiffness"]
  },
  {
    id: "F8.2", topicId: "som-08", group: "Helical springs",
    name: "Wire shear stress (uncorrected)",
    eq: "\\tau=\\frac{8PD}{\\pi d^3}",
    vars: "<b>P</b> axial load · <b>D</b> mean coil diameter · <b>d</b> wire diameter",
    cond: "Straight-wire torsion value. Design uses the Wahl-corrected τmax (F8.3).",
    tags: ["wire stress"]
  },
  {
    id: "F8.3", topicId: "som-08", group: "Helical springs",
    name: "Wahl correction factor",
    eq: "K=\\frac{4C-1}{4C-4}+\\frac{0.615}{C},\\qquad \\tau_{\\max}=K\\,\\frac{8PD}{\\pi d^3}",
    vars: "<b>C = D/d</b> spring index · τmax at the inner fibre",
    cond: "K ≈ 1.25 at C=6, 1.18 at C=8, 1.12 at C=12. Never design on uncorrected τ.",
    tags: ["Wahl factor", "correction"]
  },
  {
    id: "F8.4", topicId: "som-08", group: "Helical springs",
    name: "Spring index",
    eq: "C=\\frac{D}{d}",
    vars: "Mean coil diameter over wire diameter",
    cond: "Preferred 4–12 (6–8 typical). Below 4: hard to coil, K large. Above 12: tangles/buckles.",
    tags: ["spring index", "C"]
  },
  {
    id: "F8.5", topicId: "som-08", group: "Helical spring design",
    name: "Wire size from allowable stress",
    eq: "d=\\sqrt{\\frac{8PCK}{\\pi\\tau_{allow}}}",
    vars: "With D = Cd chosen first; K = Wahl factor at that C",
    cond: "Then n from required rate: n = Gd⁴/(8D³k). Adopt up and re-verify τ and δ.",
    tags: ["design", "wire diameter"]
  },
  {
    id: "F8.6", topicId: "som-08", group: "Helical springs",
    name: "Stored energy",
    eq: "U=\\frac{P\\delta}{2}=\\frac{P^2}{2k}",
    vars: "<b>P</b> load · <b>δ</b> deflection · <b>k</b> rate (consistent units)",
    cond: "Linear spring from zero load. Sizes absorber/energy-storage springs.",
    tags: ["energy", "storage"]
  },
  {
    id: "F8.7", topicId: "som-08", group: "Combinations",
    name: "Springs in series",
    eq: "\\frac{1}{k}=\\sum_i\\frac{1}{k_i}",
    vars: "Same force through each; deflections add",
    cond: "Softer than the softest member — travel/isolation arrangements.",
    tags: ["series", "combination"]
  },
  {
    id: "F8.8", topicId: "som-08", group: "Combinations",
    name: "Springs in parallel",
    eq: "k=\\sum_i k_i",
    vars: "Same deflection; forces split in proportion to ki",
    cond: "Stiffer than the stiffest member — compact force arrangements.",
    tags: ["parallel", "combination"]
  },
  {
    id: "F8.9", topicId: "som-08", group: "Torsion springs",
    name: "Torsion spring twist & rate",
    eq: "\\phi=\\frac{64MDn}{Gd^4},\\qquad k_t=\\frac{Gd^4}{64Dn}",
    vars: "<b>M</b> applied moment · <b>φ</b> twist (rad) · <b>kt</b> rate in N·mm/rad",
    cond: "Closed-coil torsion spring. Stress: τmax = Ki·8MD/(πd³), Ki = Wahl inner factor.",
    tags: ["torsion spring", "rate"]
  },
  {
    id: "F8.10", topicId: "som-08", group: "Leaf springs",
    name: "Leaf as cantilever (building block)",
    eq: "\\delta=\\frac{WL^3}{3EI},\\qquad \\sigma_{\\max}=\\frac{6WL}{bt^2}",
    vars: "<b>W</b> end load · <b>L</b> leaf length · <b>b, t</b> width/thickness · I = bt³/12",
    cond: "Semi-elliptic spring = two cantilevers from the centre clamp (state idealisation).",
    tags: ["leaf spring", "cantilever"]
  },
  {
    id: "F8.11", topicId: "som-08", group: "Helical springs",
    name: "Solid length (coil bind)",
    eq: "L_s\\approx n_t\\,d",
    vars: "<b>nt</b> total coils (active + closed ends) · <b>d</b> wire diameter",
    cond: "Working length must stay above Ls; squared-ground ends add ≈2 inactive coils.",
    tags: ["solid length", "coil bind"]
  },
  {
    id: "F8.12", topicId: "som-08", group: "Helical springs",
    name: "Wire length in active coils",
    eq: "l=\\pi D n",
    vars: "<b>D</b> mean coil diameter · <b>n</b> active coils",
    cond: "Enters wire-twist derivations: φspring from Ml/(GJ) of the wire.",
    tags: ["wire length", "helix"]
  }
];
