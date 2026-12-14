/* ============================================================
   QUIZ — Topic som-05
   Types: mcq (single), multi (multiple correct), tf, short
   ============================================================ */

window.QUIZ_SOM05 = {
  title: "Knowledge Check — Theory of Bending & Bending Stresses",
  pass: 70,
  questions: [
    {
      id: "q1",
      type: "mcq",
      prompt: "For a homogeneous beam in pure bending with no axial force, the neutral axis passes through the centroid because:",
      options: [
        "The resultant of the bending stresses over the section must vanish (∫σ dA = 0, hence ∫y dA = 0)",
        "The section is always symmetric",
        "The shear force is zero in pure bending",
        "Steel and concrete have the same modulus"
      ],
      correct: 0,
      explain: "With σ = Ey/ρ, equilibrium with no axial load requires ∫σ dA = (E/ρ)∫y dA = 0, so ∫y dA = 0 — the defining property of the centroidal axis. Symmetry is sufficient but not necessary (T-sections bend about their centroidal NA with no symmetry). For composite sections the NA is the centroid of the transformed section."
    },
    {
      id: "q2",
      type: "mcq",
      prompt: "The elastic section modulus Z of a rectangular section of width b and depth d is:",
      options: ["bd³/12", "bd²/6", "bd²/12", "b²d/6"],
      correct: 1,
      explain: "Z = I/ymax = [bd³/12]/(d/2) = bd²/6. bd³/12 is I itself (units mm⁴, not mm³), and bd²/12 is the classic factor-of-two slip. Always check dimensions: Z must be a volume (mm³)."
    },
    {
      id: "q3",
      type: "mcq",
      prompt: "In σ = My/I, the maximum bending stress in a section occurs:",
      options: [
        "At the neutral axis",
        "At the extreme fibre farthest from the neutral axis",
        "At mid-depth, always",
        "Where the shear force is maximum"
      ],
      correct: 1,
      explain: "Stress varies linearly with distance y from the NA: zero at the NA, maximum at the farthest fibre (σmax = M/Z). For unsymmetric sections that fibre may be the bottom (stem tip of a T) rather than mid-depth folklore. The shear force governs Module 06's τ, not this σ."
    },
    {
      id: "q4",
      type: "mcq",
      prompt: "An I-section and a rectangle have the same area and the same depth. Their section moduli compare approximately as:",
      options: [
        "Equal",
        "I-section ≈ 1.5 × rectangle",
        "I-section ≈ 2.1 × rectangle",
        "Rectangle ≈ 3 × I-section"
      ],
      correct: 2,
      explain: "Material near the NA contributes little to I. Moving the rectangle's middle material into flanges (the I-section) roughly doubles Z at equal area and depth — 2.09× in Competitive 1 of the module (Z = 1.164 × 10⁶ vs 5.56 × 10⁵ mm³). Shape efficiency, not quantity, is the I-section's advantage."
    },
    {
      id: "q5",
      type: "multi",
      prompt: "Select ALL statements that are true.",
      options: [
        "Bending stress varies linearly with distance from the neutral axis.",
        "The bending stress is zero at the neutral axis.",
        "The neutral axis is always at mid-depth of the section.",
        "Curvature is given by κ = M/(EI).",
        "In a transformed composite section, the steel stress at a level is m times the concrete stress at the same level."
      ],
      correct: [0, 1, 3, 4],
      explain: "Linearity follows from plane sections + Hooke's law (σ = Ey/ρ). σ = 0 at y = 0 by construction. The NA is at mid-depth only for symmetric sections — T-sections shift it toward the flange. κ = M/(EI) is equation (4) of the module and seeds Module 09. Same strain ⇒ stresses in ratio of moduli ⇒ σs = m·σc at the same y."
    },
    {
      id: "q6",
      type: "tf",
      prompt: "For an unsymmetric section such as a T-beam, a single section modulus Z is sufficient to check both extreme fibres.",
      options: ["True", "False"],
      correct: 1,
      explain: "False. Ztop = I/ytop and Zbottom = I/ybot differ (3.2× in Advanced 1: 1.16 × 10⁶ vs 3.65 × 10⁵ mm³). Both fibres must be checked with their own modulus; the farther fibre (stem tip, 219 MPa vs flange 69 MPa) usually governs. A single mid-depth Z would miss the governing stress entirely."
    },
    {
      id: "q7",
      type: "tf",
      prompt: "For a rectangular section of fixed width, doubling the depth quadruples the section modulus Z = bd²/6.",
      options: ["True", "False"],
      correct: 0,
      explain: "True. Z ∝ d² at fixed b: depth is the most efficient lever in bending design (area only doubles while Z quadruples, if width is held). This is why deep, narrow sections beat shallow, wide ones of equal area — the same lesson as the I-section's shape efficiency."
    },
    {
      id: "q8",
      type: "short",
      prompt: "A rectangular beam 250 mm wide × 400 mm deep carries a sagging moment of 90 kN·m. Calculate the maximum bending stress in MPa.",
      unit: "MPa",
      answers: [{ value: 13.5, tol: 0.4 }],
      explain: "Z = bd²/6 = 250(400)²/6 = 6.667 × 10⁶ mm³. σmax = M/Z = 90 × 10⁶/6.667 × 10⁶ = 13.5 MPa (compression at the top fibre, tension at the bottom). Stress is zero at the NA (mid-depth) and varies linearly between."
    },
    {
      id: "q9",
      type: "short",
      prompt: "A solid circular section of diameter 200 mm carries a bending moment of 20 kN·m. Calculate the maximum bending stress in MPa.",
      unit: "MPa",
      answers: [{ value: 25.5, tol: 0.8 }],
      explain: "Z = πd³/32 = π(200)³/32 = 7.854 × 10⁵ mm³. σmax = 20 × 10⁶/7.854 × 10⁵ = 25.5 MPa at the extreme fibres. Equivalently σmax = 32M/(πd³) — the same Z form used for the shaft surface stress in Topic 04."
    },
    {
      id: "q10",
      type: "mcq",
      prompt: "A beam must resist M = 250 kN·m with σallow = 240 MPa. The required section modulus Zreq is closest to:",
      options: ["0.75 × 10⁶ mm³", "1.04 × 10⁶ mm³", "1.16 × 10⁶ mm³", "2.50 × 10⁶ mm³"],
      correct: 1,
      explain: "Zreq = M/σallow = 250 × 10⁶/240 = 1.042 × 10⁶ mm³. The module's I-section (Z = 1.164 × 10⁶ mm³) satisfies it at σ = 215 MPa; a 200 × 180 rectangle (Z = 1.08 × 10⁶ mm³) also satisfies it but weighs 3.24× more. Always verify with σmax = M/Z after selecting."
    }
  ]
};
