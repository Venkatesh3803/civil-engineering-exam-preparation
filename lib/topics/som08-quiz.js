/* ============================================================
   QUIZ — Topic som-08
   Types: mcq (single), multi (multiple correct), tf, short
   ============================================================ */

window.QUIZ_SOM08 = {
  title: "Knowledge Check — Springs",
  pass: 70,
  questions: [
    {
      id: "q1",
      type: "mcq",
      prompt: "The rate of a close/open-coiled helical compression spring (active coils n) is:",
      options: [
        "k = Gd³/(8D⁴n)",
        "k = Gd⁴/(8D³n)",
        "k = Gd⁴/(64Dn)",
        "k = Ed⁴/(8D³n)"
      ],
      correct: 1,
      explain: "k = Gd⁴/(8D³n): fourth power on wire diameter d, cube on mean coil diameter D, inverse in active coils n, with shear modulus G (torsion of the wire). Option 3 is the torsion-spring rate (per radian); swapping the 8D³ and 64D forms between axial and torsion springs is the planted trap."
    },
    {
      id: "q2",
      type: "mcq",
      prompt: "The Wahl factor K in τmax = K·8PD/(πd³) corrects the simple torsion stress for:",
      options: [
        "Temperature change in service",
        "Curvature stress concentration at the inner fibre plus direct shear stress",
        "Axial buckling of the spring",
        "Friction between coils"
      ],
      correct: 1,
      explain: "The coiled wire is curved, concentrating torsional stress at the inner fibre, and the direct shear P/A adds at that same fibre. Wahl's K(C) = (4C−1)/(4C−4) + 0.615/C captures both: K = 1.25 at C = 6, 1.18 at C = 8. Ignoring it understates τmax by 12–40%."
    },
    {
      id: "q3",
      type: "mcq",
      prompt: "The spring index C = D/d is normally kept in the range:",
      options: ["1–2", "4–12", "15–25", "30–50"],
      correct: 1,
      explain: "C ≈ 4–12 (6–8 preferred). Below 4 the wire is hard to coil and K grows large; above 12 springs tangle, buckle easily, and rate/stress become inefficient. C is chosen first in design, then wire size follows from τallow."
    },
    {
      id: "q4",
      type: "mcq",
      prompt: "Two springs of rates 20 N/mm and 30 N/mm are connected in series. The equivalent rate is:",
      options: ["50 N/mm", "25 N/mm", "12 N/mm", "60 N/mm"],
      correct: 2,
      explain: "Series: compliances add, 1/k = 1/20 + 1/30 = 0.0833, so k = 12.0 N/mm — softer than the softer spring. 50 N/mm would be the parallel combination. Sanity bound: series k must lie below min(k₁,k₂); parallel k above max(k₁,k₂)."
    },
    {
      id: "q5",
      type: "multi",
      prompt: "Select ALL statements that are true.",
      options: [
        "Spring rate k varies with the fourth power of wire diameter.",
        "Deflection under load P is δ = P/k for a linear spring.",
        "A torsion spring's rate is Gd⁴/(64Dn) per radian.",
        "Solid length is approximately total coils × wire diameter.",
        "Increasing mean coil diameter D (at fixed d, n) increases the rate k."
      ],
      correct: [0, 1, 2, 3],
      explain: "k ∝ d⁴ (the strongest design lever), δ = P/k defines k, the torsion-spring rate is Gd⁴/(64Dn), and coil bind occurs near Ls ≈ nₜd. The last statement is false: k ∝ 1/D³, so larger D <em>softens</em> the spring (while raising wire stress via 8PD)."
    },
    {
      id: "q6",
      type: "tf",
      prompt: "For a spring index C = 8, the Wahl correction is negligible (K ≈ 1.0), so τ = 8PD/(πd³) may be used uncorrected without loss of safety.",
      options: ["True", "False"],
      correct: 1,
      explain: "False. At C = 8, K = 1.184 — an 18% stress uplift at the inner fibre. In Basic 1 that is the difference between 283 MPa and the true 335 MPa. K only approaches 1.10 at C = 12. Spring designs are checked on the corrected stress."
    },
    {
      id: "q7",
      type: "tf",
      prompt: "A leaf spring works primarily in bending, whereas a helical coil spring works primarily by twisting of its wire.",
      options: ["True", "False"],
      correct: 0,
      explain: "True. Leaves are flat beams: σ = My/I and δ = WL³/(3EI) (cantilever building block). Coil springs deflect by wire torsion: torque PD/2 twists wire of length πDn, giving k = Gd⁴/(8D³n). Same word 'spring', opposite deformation mechanisms."
    },
    {
      id: "q8",
      type: "short",
      prompt: "A steel spring has wire d = 8 mm, mean coil D = 48 mm and n = 6 active coils (G = 79 GPa). Calculate its rate k in N/mm.",
      unit: "N/mm",
      answers: [{ value: 61, tol: 2 }],
      explain: "k = Gd⁴/(8D³n) = 79 000(8⁴)/[8(48)³(6)] = 79 000(4096)/(5 308 416) = 61.0 N/mm. Under 1 kN the deflection is δ = 1000/61.0 = 16.4 mm, and τmax (Wahl, C = 6) ≈ 299 MPa."
    },
    {
      id: "q9",
      type: "short",
      prompt: "For the spring in Q8 (d = 8 mm, D = 48 mm) loaded with P = 500 N, calculate τmax in MPa using the Wahl correction.",
      unit: "MPa",
      answers: [{ value: 149.5, tol: 6 }],
      explain: "C = 48/8 = 6, K = 1.253. Uncorrected τ = 8PD/(πd³) = 8(500)(48)/(π·512) = 119.4 MPa. Corrected: τmax = 1.253 × 119.4 = 149.5 MPa at the inner fibre. (At the lab default P = 1 kN the same spring reads τmax ≈ 299 MPa.)"
    },
    {
      id: "q10",
      type: "mcq",
      prompt: "For a torsion spring with active coils n, mean diameter D and wire diameter d, the twist angle φ under moment M is:",
      options: [
        "φ = MDn/(Gd⁴)",
        "φ = 64MDn/(Gd⁴)",
        "φ = 8MDn/(Gd⁴)",
        "φ = TL/(GJ) with J = πD⁴/32"
      ],
      correct: 1,
      explain: "φ = 64MDn/(Gd⁴) (φ in radians), giving the torsional rate kt = Gd⁴/(64Dn) N·mm/rad. This is the torsion-spring form — distinct from the axial rate Gd⁴/(8D³n). Using the axial formula for a torsion spring (or degrees for φ) are the standard traps."
    }
  ]
};
