/* ============================================================
   QUIZ — Topic som-04
   Types: mcq (single), multi (multiple correct), tf, short
   ============================================================ */

window.QUIZ_SOM04 = {
  title: "Knowledge Check — Principal Stresses & Mohr's Circle",
  pass: 70,
  questions: [
    {
      id: "q1",
      type: "mcq",
      prompt: "For an element with σx = 60 MPa, σy = 20 MPa and τxy = 30 MPa (tension positive), the major principal stress σ1 is closest to:",
      options: ["76.1 MPa", "60.0 MPa", "40.0 MPa", "3.9 MPa"],
      correct: 0,
      explain: "C = (60+20)/2 = 40 MPa and R = √[((60−20)/2)² + 30²] = √(400+900) = 36.1 MPa. Hence σ1 = C + R = 76.1 MPa and σ2 = C − R = 3.9 MPa. Option 60 MPa is just σx, which is not principal unless τxy = 0; 40 MPa is the centre value C."
    },
    {
      id: "q2",
      type: "mcq",
      prompt: "For σx = 50 MPa, σy = −30 MPa and τxy = 40 MPa, the principal plane θp for σ1 (counter-clockwise from x) is:",
      options: ["22.5°", "−67.5°", "67.5°", "45.0°"],
      correct: 0,
      explain: "θp = ½·atan2(2τxy, σx−σy) = ½·atan2(80, 80) = ½(45°) = 22.5°. The atan2 form selects the quadrant belonging to σ1 = 66.6 MPa. −67.5° (and equivalently 112.5°) is the σ2 plane: substituting θ = −67.5° into the transformation equations gives σ = −46.6 MPa, not σ1."
    },
    {
      id: "q3",
      type: "mcq",
      prompt: "The centre of Mohr's circle for a plane stress element is located at:",
      options: [
        "(σx − σy)/2 on the σ-axis",
        "(σx + σy)/2 on the σ-axis",
        "τxy on the τ-axis",
        "The origin, always"
      ],
      correct: 1,
      explain: "The centre C is the midpoint of the diameter joining X = (σx, τxy) and Y = (σy, −τxy), so C = (σx + σy)/2 on the σ-axis. It is also the average of the principal stresses (σ1 + σ2)/2 and the normal stress on the maximum-shear planes. The origin occurs only when σx + σy = 0."
    },
    {
      id: "q4",
      type: "mcq",
      prompt: "An element has σx = 90 MPa, σy = 30 MPa, τxy = 20 MPa, giving σ1 = 96.1 MPa and σ2 = 23.9 MPa. The absolute maximum shear stress is:",
      options: ["36.1 MPa", "48.0 MPa", "60.0 MPa", "96.1 MPa"],
      correct: 1,
      explain: "Both principal stresses are tensile, so with σ3 = 0 the largest gap is σ1 − 0, giving τabs = σ1/2 = 48.0 MPa on out-of-plane planes. 36.1 MPa is only the maximum in-plane shear (the radius R). Reporting R here is the classic error: Tresca uses the absolute value, 48.0 MPa."
    },
    {
      id: "q5",
      type: "multi",
      prompt: "Select ALL statements that are true.",
      options: [
        "The shear stress is zero on the principal planes.",
        "σx′ + σy′ = σx + σy for every orientation θ.",
        "The radius of Mohr's circle equals the maximum in-plane shear stress.",
        "Rotating the element by θ moves the point on Mohr's circle by θ.",
        "A pure shear element τ has principal stresses +τ and −τ at ±45°."
      ],
      correct: [0, 1, 2, 4],
      explain: "Principal planes are defined by τ = 0. The invariant σx′ + σy′ = 2C holds for all θ. R is by construction the maximum in-plane shear (±R at the top/bottom of the circle). Element rotation θ becomes 2θ on the circle, so the fourth statement is false. Pure shear (C = 0) gives σ1,2 = ±τ at θp = ½·atan2(2τ, 0) = 45°."
    },
    {
      id: "q6",
      type: "tf",
      prompt: "If σ1 and σ2 have opposite signs, the absolute maximum shear stress equals the maximum in-plane shear stress.",
      options: ["True", "False"],
      correct: 0,
      explain: "True. With σ1 > 0 > σ2 (and σ3 = 0 between them), the largest principal gap is σ1 − σ2, so τabs = (σ1 − σ2)/2 = R, the in-plane value. The out-of-plane candidates σ1/2 and |σ2|/2 are both smaller. The shaft bending+torsion element is the standard example."
    },
    {
      id: "q7",
      type: "tf",
      prompt: "On Mohr's circle, rotating the element by θ through θp moves the radius CX by θp to the σ1 point.",
      options: ["True", "False"],
      correct: 1,
      explain: "False. The angle doubles: the radius CX rotates by 2θp on the circle (clockwise for positive θp on the τ-up plot used here). Forgetting the factor of two is the commonest Mohr error. The principal values σ1, σ2 themselves are unaffected — only the plane angle is wrong."
    },
    {
      id: "q8",
      type: "short",
      prompt: "An element has σx = 60 MPa, σy = 20 MPa, τxy = 30 MPa. Calculate the major principal stress σ1 in MPa.",
      unit: "MPa",
      answers: [{ value: 76.1, tol: 1 }],
      explain: "C = 40 MPa, R = √(20² + 30²) = 36.06 MPa, so σ1 = 40 + 36.06 = 76.06 MPa. Check with the invariant: σ2 = 80 − 76.06 = 3.94 MPa, and σ1 + σ2 = 80 = σx + σy ✓."
    },
    {
      id: "q9",
      type: "short",
      prompt: "An element has σx = 100 MPa, σy = 40 MPa, τxy = −30 MPa. Calculate θp for σ1 in degrees (counter-clockwise from x; give a signed value).",
      unit: "°",
      answers: [{ value: -22.5, tol: 1 }],
      explain: "θp = ½·atan2(2τxy, σx−σy) = ½·atan2(−60, 60) = ½(−45°) = −22.5°, i.e. 22.5° clockwise from x. The negative τxy rotates σ1 clockwise (for σx > σy). Substituting θ = −22.5° into the transformation equations gives σx′ = 112.4 MPa with τ = 0 ✓."
    },
    {
      id: "q10",
      type: "mcq",
      prompt: "A solid shaft surface element carries bending stress σ = 117.9 MPa and torsional shear τ = 42.4 MPa. The major principal stress is closest to:",
      options: ["72.6 MPa", "117.9 MPa", "131.6 MPa", "160.3 MPa"],
      correct: 2,
      explain: "σ1,2 = σ/2 ± √((σ/2)² + τ²) = 58.95 ± √(58.95² + 42.4²) = 58.95 ± 72.64, so σ1 = 131.6 MPa and σ2 = −13.7 MPa. 72.6 MPa is the maximum shear stress R; 117.9 MPa is the bending stress alone; 160.3 MPa is σ + τ, which has no mechanical meaning. The principal plane is at θp = ½·atan2(84.8, 117.9) ≈ 17.9°."
    }
  ]
};
