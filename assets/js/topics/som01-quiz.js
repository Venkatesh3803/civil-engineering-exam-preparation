/* ============================================================
   QUIZ — Topic som-01
   Types: mcq (single), multi (multiple correct), tf, short
   ============================================================ */

window.QUIZ_SOM01 = {
  title: "Knowledge Check — Simple Stresses & Strains",
  pass: 70,
  questions: [
    {
      id: "q1",
      type: "mcq",
      prompt: "A steel rod and an aluminium rod have the same length and the same cross-sectional area, and carry the same axial load. Which statement is correct?",
      options: [
        "Both have the same stress and the same elongation.",
        "Both have the same stress, but the aluminium rod elongates more.",
        "The steel rod has the greater stress because it is stiffer.",
        "The aluminium rod has the greater stress but the same elongation."
      ],
      correct: 1,
      explain: "Stress depends only on P and A, so both are at the same stress. Elongation is δ = PL/AE; with P, L and A equal, δ is inversely proportional to E. Since E_al ≈ 70 GPa and E_steel ≈ 200 GPa, the aluminium rod stretches about 2.9 times more. This is the essential difference between strength (stress capacity) and stiffness (deformation resistance)."
    },
    {
      id: "q2",
      type: "mcq",
      prompt: "A 25 mm diameter bar carries an axial tensile load of 120 kN. The normal stress is closest to:",
      options: ["122 MPa", "244 MPa", "489 MPa", "611 MPa"],
      correct: 1,
      explain: "A = π(25)²/4 = 490.9 mm². σ = 120 000/490.9 = 244.5 MPa. Option 122 MPa comes from using the radius instead of the diameter in the area formula (A = πr² with r = 12.5 gives 490.9, so that is not the trap); 489 MPa comes from using A = πd²/2; 611 MPa from A = πd²/4 with d = 15.7. The reliable check: a 25 mm bar has about 491 mm², so 120 kN/491 mm² ≈ 244 N/mm²."
    },
    {
      id: "q3",
      type: "mcq",
      prompt: "For a steel with E = 200 GPa and G = 80 GPa, Poisson's ratio is:",
      options: ["0.20", "0.25", "0.30", "0.40"],
      correct: 1,
      explain: "Use G = E/[2(1+μ)] → 1+μ = E/(2G) = 200/(160) = 1.25 → μ = 0.25. The relation is a consequence of isotropic elasticity and can be derived from a pure-shear element with principal stresses ±τ on 45° planes. A value of 0.30 would require G ≈ 76.9 GPa."
    },
    {
      id: "q4",
      type: "mcq",
      prompt: "A 16 mm diameter steel rod, 3 m long, carries 40 kN. Taking E = 200 GPa, its elongation is approximately:",
      options: ["0.75 mm", "1.49 mm", "2.98 mm", "5.96 mm"],
      correct: 2,
      explain: "A = π(16)²/4 = 201.1 mm². δ = PL/AE = 40 000 × 3000/(201.1 × 200 000) = 2.98 mm. The 1.49 mm option results from doubling the area (using d = 22.6 mm); 5.96 mm from halving it. Note that δ ∝ 1/d², so a 16 mm rod stretches four times as much as a 32 mm rod under the same load."
    },
    {
      id: "q5",
      type: "multi",
      prompt: "Select ALL statements that are true for a linearly elastic isotropic material.",
      options: [
        "Stress has units of force per unit area.",
        "Strain is dimensionless.",
        "Young's modulus is a measure of strength.",
        "A free bar heated uniformly develops no thermal stress.",
        "Poisson's ratio can be 0.6 for a stable isotropic material."
      ],
      correct: [0, 1, 3],
      explain: "Stress is force/area (Pa); strain is a length ratio and therefore dimensionless; free thermal expansion produces strain but no stress because nothing restrains it. E measures stiffness, not strength — a material can be stiff and weak (glass) or compliant and strong (some polymers). For a stable isotropic linear elastic material, −1 &lt; μ &lt; 0.5; μ = 0.6 would imply a negative bulk modulus."
    },
    {
      id: "q6",
      type: "tf",
      prompt: "A bar fully restrained at both ends and heated uniformly develops a thermal stress proportional to its length.",
      options: ["True", "False"],
      correct: 1,
      explain: "False. For full restraint, σ = EαΔT. The length cancels because the free expansion αΔTL and the elastic shortening PL/AE are both proportional to L. Length affects the force (P = σA) only through the area, not through the stress. This is a classic examination trap."
    },
    {
      id: "q7",
      type: "tf",
      prompt: "Doubling the diameter of a prismatic bar, while keeping the load and length unchanged, reduces its elongation to one-quarter.",
      options: ["True", "False"],
      correct: 0,
      explain: "True. Area scales with d², so doubling d multiplies A by four. Since δ = PL/AE, δ falls by a factor of four. This is why increasing diameter is such an efficient way to control axial deformation — but it is a costly way to control bending, where stiffness scales with d⁴ and mass with d²."
    },
    {
      id: "q8",
      type: "mcq",
      prompt: "A steel bar under uniaxial tension has an axial strain of 0.0010 and μ = 0.30. Its volumetric strain is:",
      options: ["0.0004 (increase)", "0.0004 (decrease)", "0.0010 (increase)", "0.0016 (decrease)"],
      correct: 0,
      explain: "e = ε(1 − 2μ) = 0.0010 × (1 − 0.6) = 4 × 10⁻⁴. The volume increases because μ &lt; 0.5; the lateral contraction only partly offsets the axial extension. If μ were 0.5 (rubber), the volume would remain constant. The result is positive, so it is an increase."
    },
    {
      id: "q9",
      type: "short",
      prompt: "A 20 mm diameter steel bar carries an axial tensile load of 60 kN. Calculate the normal stress in MPa (answer to one decimal place).",
      unit: "MPa",
      answers: [{ value: 190.99, tol: 1.5 }],
      explain: "A = π(20)²/4 = 314.16 mm²; σ = 60 000/314.16 = 190.99 MPa. Because 1 N/mm² = 1 MPa, keeping the load in N and the area in mm² gives the answer directly. For mild steel this is below yield (250 MPa), so the elastic assumption is valid."
    },
    {
      id: "q10",
      type: "multi",
      prompt: "Which of the following are assumptions behind the formula σ = P/A for a prismatic bar?",
      options: [
        "The material is homogeneous and isotropic.",
        "The load acts along the centroidal axis.",
        "The material must be ductile.",
        "The section is uniform and the stress is evaluated away from the load application point.",
        "The stress is uniform across the section."
      ],
      correct: [0, 1, 3, 4],
      explain: "Uniform stress requires a homogeneous, isotropic material, a centroidal axial load, a prismatic section, and a location away from local disturbances (Saint-Venant). Ductility is not required for the formula to hold — it is a property that affects failure mode and redistribution, not the elastic stress distribution. Note that 'uniform stress' is an assumption, not a proven fact: near a connection the real distribution is not uniform."
    }
  ]
};
