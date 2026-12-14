/* ============================================================
   QUIZ — Topic som-07
   Types: mcq (single), multi (multiple correct), tf, short
   ============================================================ */

window.QUIZ_SOM07 = {
  title: "Knowledge Check — Theory of Torsion",
  pass: 70,
  questions: [
    {
      id: "q1",
      type: "mcq",
      prompt: "The torsion equation for a circular shaft is:",
      options: [
        "T/J = τ/r = Gθ/L",
        "T/I = σ/y = Eθ/L",
        "τ = VQ/(Ib)",
        "σ = My/I"
      ],
      correct: 0,
      explain: "T/J = τ/r = Gθ/L links torque, polar moment, shear stress at radius r, shear modulus and twist. The second option mixes bending quantities (I, y) with twist; the third is the beam shear-stress formula (Module 06); the fourth is flexure (Module 05). Confusing the T/J family with the M/I family is the planted trap."
    },
    {
      id: "q2",
      type: "mcq",
      prompt: "For a solid shaft of diameter d under torque T, the maximum shear stress is:",
      options: [
        "32T/(πd³)",
        "16T/(πd³)",
        "8T/(πd³)",
        "πd³/(16T)"
      ],
      correct: 1,
      explain: "Zp = πd³/16, so τmax = T/Zp = 16T/(πd³). The 32-form belongs to bending (σmax = 32M/(πd³) with Z = πd³/32). Swapping 16 and 32 between torsion and bending is the classic planted error — derive Zp = J/rmax = (πd⁴/32)/(d/2) if unsure."
    },
    {
      id: "q3",
      type: "mcq",
      prompt: "A hollow shaft with Di/Do = 0.8 has the same weight per metre as a solid shaft. At the same allowable shear stress, its torque capacity is larger by a factor of approximately:",
      options: ["1.55", "2.00", "2.73", "3.40"],
      correct: 2,
      explain: "Equal-weight ratio = (1−k⁴)/(1−k²)^{3/2} with k = 0.8: (1−0.4096)/(0.36)^{1.5} = 0.5904/0.216 = 2.73. The 1.55 value corresponds to k = 0.6. The comparison basis matters: at equal <em>outer diameter</em> the hollow shaft is weaker (higher τ) but far lighter."
    },
    {
      id: "q4",
      type: "mcq",
      prompt: "Doubling the diameter of a solid shaft (same torque, length, material) changes the angle of twist by:",
      options: [
        "Doubling it",
        "Halving it",
        "Reducing it to 1/16",
        "No change"
      ],
      correct: 2,
      explain: "θ = TL/(GJ) and J ∝ d⁴, so doubling d multiplies J by 16 and twist falls to 1/16. Stiffness is fourth-power greedy — which is why twist limits, not stress, so often size real shafts. Stress falls by 1/8 (τ ∝ 1/d³) over the same change."
    },
    {
      id: "q5",
      type: "multi",
      prompt: "Select ALL statements that are true.",
      options: [
        "Shear stress in torsion varies linearly with radius, zero at the centre.",
        "Maximum shear stress occurs at the outer surface of the shaft.",
        "Power, torque and speed are related by P = 2πNT/60.",
        "Shear stress in torsion is maximum at the centre of the shaft.",
        "In series compound shafts the twists of the segments add.",
        "In parallel (bonded) compound shafts the torques add in proportion to GJ."
      ],
      correct: [0, 1, 2, 4, 5],
      explain: "τ = Tr/J is linear in r with τ(0) = 0 and τmax at r = rmax, so the fourth statement is false. P = Tω with ω = 2πN/60 gives the power relation. Series segments share torque so their twists TL/(GJ) add; parallel parts share twist so their torques add by GJ share."
    },
    {
      id: "q6",
      type: "tf",
      prompt: "In a solid shaft under torsion, the shear stress is maximum at the centre and zero at the surface.",
      options: ["True", "False"],
      correct: 1,
      explain: "False — exactly reversed. τ = Tr/J gives τ = 0 at the centre (r = 0) and τmax = T/Zp at the surface (r = rmax). This is also why hollow shafts work: the removed core carried almost no stress. The centre-maximum picture belongs to no standard distribution (bending peaks at fibres, beam shear at the NA)."
    },
    {
      id: "q7",
      type: "tf",
      prompt: "The angle of twist θ in θ = TL/(GJ) must be expressed in radians when the formula is evaluated.",
      options: ["True", "False"],
      correct: 0,
      explain: "True. γ = rθ/L and θ = TL/(GJ) come from arc-length geometry (s = rθ), which is radian-based. Feeding degrees understates twist by 57×. Compute in radians, convert to degrees (×180/π) only for reporting."
    },
    {
      id: "q8",
      type: "short",
      prompt: "A solid steel shaft of diameter 50 mm carries a torque of 1.0 kN·m. Calculate the maximum shear stress in MPa.",
      unit: "MPa",
      answers: [{ value: 40.7, tol: 1.5 }],
      explain: "τmax = 16T/(πd³) = 16(1.0 × 10⁶)/(π × 50³) = 16 × 10⁶/392 699 = 40.7 MPa at the surface. Via Zp: Zp = π(50)³/16 = 24 544 mm³, τmax = 10⁶/24 544 = 40.7 MPa ✓."
    },
    {
      id: "q9",
      type: "short",
      prompt: "A shaft rotates at 1440 rpm under a torque of 2.0 kN·m. Calculate the power transmitted in kW.",
      unit: "kW",
      answers: [{ value: 301.6, tol: 3 }],
      explain: "P = 2πNT/60 = 2π(1440)(2000)/60 = 301 600 W ≈ 301.6 kW. Equivalently ω = 150.8 rad/s and P = Tω = 2000 × 150.8 = 301.6 kW. Inverted: a 302 kW motor at 1440 rpm delivers ≈2.0 kN·m — the standard first step of shaft design."
    },
    {
      id: "q10",
      type: "mcq",
      prompt: "A shaft surface element (70 mm shaft, M = 4 kN·m, T = 3 kN·m) has σ = 118.8 MPa and τ = 44.5 MPa. The major principal stress is closest to:",
      options: ["118.8 MPa", "133.6 MPa", "163.3 MPa", "74.2 MPa"],
      correct: 1,
      explain: "σ1 = σ/2 + √((σ/2)² + τ²) = 59.4 + √(59.4² + 44.5²) = 59.4 + 74.2 = 133.6 MPa. 118.8 MPa is the bending stress alone; 163.3 MPa is meaningless σ + τ; 74.2 MPa is Mohr's radius R (= τmax in-plane). Combined checks must use principals, not components."
    }
  ]
};
