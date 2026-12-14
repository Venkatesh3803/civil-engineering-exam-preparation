/* ============================================================
   QUIZ — Topic som-06
   Types: mcq (single), multi (multiple correct), tf, short
   ============================================================ */

window.QUIZ_SOM06 = {
  title: "Knowledge Check — Shear Stress Distribution in Beams",
  pass: 70,
  questions: [
    {
      id: "q1",
      type: "mcq",
      prompt: "In the formula τ = VQ/(Ib) for the shear stress at a level in a beam, the width b is:",
      options: [
        "The width of the section at the level where τ is sought",
        "The flange width, always",
        "The total depth of the section",
        "The spacing of stirrups"
      ],
      correct: 0,
      explain: "b is the total width of the cross-section at the level of interest. In an I-section web that is the web thickness tw (say 12 mm), not the flange width. Using the flange width in the web understates τ by the ratio bf/tw — the commonest error in this topic. Q is the first moment of the area on one side of the level about the neutral axis."
    },
    {
      id: "q2",
      type: "mcq",
      prompt: "For a rectangular section, the maximum shear stress (at the neutral axis) compared with the average shear stress V/A is:",
      options: ["Equal to V/A", "4/3 times V/A", "3/2 times V/A", "Twice V/A"],
      correct: 2,
      explain: "The rectangular distribution is parabolic with τmax = 1.5·(V/A) at the neutral axis and zero at the extreme fibres. The factor 4/3 belongs to the circular section. In short form, τmax = 3V/(2bd) for a b × d rectangle."
    },
    {
      id: "q3",
      type: "mcq",
      prompt: "For a solid circular section, τmax = k·(V/A) at the centre, where k is closest to:",
      options: ["1.00", "1.33", "1.50", "1.75"],
      correct: 1,
      explain: "For a circle τmax = (4/3)·(V/A) ≈ 1.33·τavg at the centre, zero at the top and bottom points. The factor is smaller than the rectangle's 3/2 because the circle's width tapers toward the surfaces. 1.50 is the rectangular factor."
    },
    {
      id: "q4",
      type: "mcq",
      prompt: "In a typical I-section (flanges 200 × 20 mm, web 260 × 12 mm), the approximate share of the vertical shear carried by the web is:",
      options: ["About 30%", "About 50%", "About 75%", "About 93%"],
      correct: 3,
      explain: "Integrating τ(y) over the web gives ≈93% of V for typical proportions (140.2 kN of 150 kN in Intermediate/Competitive 1 of the module). The flanges carry only ≈7% as vertical shear while carrying nearly all the bending moment. This is why web thickness and stiffeners govern shear design."
    },
    {
      id: "q5",
      type: "multi",
      prompt: "Select ALL statements that are true.",
      options: [
        "For a rectangular section the shear stress is zero at the top and bottom fibres.",
        "The shear flow q = VQ/I is continuous across a flange–web junction even though τ jumps.",
        "For a rectangle, τmax occurs at the neutral axis.",
        "For a rectangle, τmax equals the average shear stress V/A.",
        "Fastener spacing on a built-up interface is s = F/q."
      ],
      correct: [0, 1, 2, 4],
      explain: "τ vanishes where Q = 0 — at the free surfaces. At a junction Q is unchanged so q = VQ/I is continuous, while τ = q/b jumps with the width. The rectangular parabola peaks at the NA at 1.5 × V/A, so the fourth statement is false. Spacing fasteners of resistance F at flow q gives s = F/q."
    },
    {
      id: "q6",
      type: "tf",
      prompt: "At an I-section flange–web junction, the vertical shear stress in the flange equals that in the web because Q is the same on both sides.",
      options: ["True", "False"],
      correct: 1,
      explain: "False. Q is indeed the same, so the shear flow q = VQ/I is the same on both sides — but τ = q/b divides by the width: tw in the web, bf in the flange. Hence τweb/τflange = bf/tw ≈ 16.7 (40.1 MPa vs 2.40 MPa in the module). The flow is continuous; the stress jumps."
    },
    {
      id: "q7",
      type: "tf",
      prompt: "In a rectangular beam the maximum shear stress occurs at the neutral axis, where the bending stress is zero.",
      options: ["True", "False"],
      correct: 0,
      explain: "True. Bending stress σ = My/I is maximum at the extreme fibres and zero at the NA; shear stress does the reverse — zero at the fibres, maximum (1.5·V/A) at the NA. The two maxima never coincide, which is why beams are checked for bending at the surface and shear/stirrups at mid-depth."
    },
    {
      id: "q8",
      type: "short",
      prompt: "A rectangular section 250 mm wide × 400 mm deep carries a shear force of 200 kN. Calculate the maximum shear stress in MPa.",
      unit: "MPa",
      answers: [{ value: 3, tol: 0.3 }],
      explain: "A = 250 × 400 = 100 000 mm², τavg = 200 000/100 000 = 2.0 MPa. Rectangle factor 1.5: τmax = 3.0 MPa at the neutral axis. Equivalently τmax = 3V/(2bd) = 3(200 000)/(2 × 250 × 400) = 3.0 MPa ✓."
    },
    {
      id: "q9",
      type: "short",
      prompt: "For an I-section with I = 1.746 × 10⁸ mm⁴ carrying V = 150 kN, the first moment at the flange–web junction is Q = 560 000 mm³. Calculate the shear flow at the junction in N/mm.",
      unit: "N/mm",
      answers: [{ value: 481, tol: 8 }],
      explain: "q = VQ/I = 150 000 × 560 000 / (1.746 × 10⁸) = 481 N/mm. This flow is what the flange–web weld must transmit per millimetre of beam. Check on either side: τweb·tw = 40.1 × 12 = 481 and τflange·bf = 2.40 × 200 = 481 N/mm ✓."
    },
    {
      id: "q10",
      type: "mcq",
      prompt: "A built-up interface carries a shear flow q = 360 N/mm. With one nail per cross-section rated at 5.4 kN, the nail spacing is:",
      options: ["10 mm", "15 mm", "20 mm", "60 mm"],
      correct: 1,
      explain: "s = F/q = 5400 N / 360 N/mm = 15 mm. The spacing decreases where the flow is larger (near supports, where V is largest) and increases where q falls. Note the units: F/q with F in N and q in N/mm gives mm directly."
    }
  ]
};
