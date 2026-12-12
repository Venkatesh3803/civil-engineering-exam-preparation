/* ============================================================
   QUIZ — Topic som-03
   Types: mcq (single), multi (multiple correct), tf, short
   ============================================================ */

window.QUIZ_SOM03 = {
  title: "Knowledge Check — Shear Force & Bending Moment Diagrams",
  pass: 70,
  questions: [
    {
      id: "q1",
      type: "mcq",
      prompt: "In the sign convention used in this module, a positive bending moment is one that:",
      options: [
        "Causes sagging, with tension at the bottom and compression at the top.",
        "Causes hogging, with tension at the top and compression at the bottom.",
        "Always acts clockwise on the left face of a cut.",
        "Is necessarily zero at midspan."
      ],
      correct: 0,
      explain: "Sagging is positive: the beam curves like a smile, the bottom fibres are stretched in tension and the top fibres are compressed. Hogging is negative. The convention is stated once and used consistently; the sagging-positive rule is the universal part, while the plotted sign of shear varies between textbooks."
    },
    {
      id: "q2",
      type: "mcq",
      prompt: "A simply supported beam of span 8 m carries a central point load of 50 kN. The maximum bending moment is closest to:",
      options: ["50 kN·m", "100 kN·m", "200 kN·m", "400 kN·m"],
      correct: 1,
      explain: "For a central point load, Mmax = WL/4 = 50 × 8/4 = 100 kN·m. The reactions are 25 kN each, so M at midspan is 25 × 4 = 100 kN·m. The option 200 kN·m comes from using WL/2, and 400 kN·m from WL; both are dimensionally plausible but wrong by a factor of 2 or 4."
    },
    {
      id: "q3",
      type: "mcq",
      prompt: "The bending moment in a beam reaches a local maximum or minimum at a section where:",
      options: [
        "The shear force is maximum.",
        "The shear force is zero or changes sign.",
        "The applied load is maximum.",
        "The slope of the bending-moment diagram is maximum."
      ],
      correct: 1,
      explain: "Since V = dM/dx, the slope of the BMD is the shear. A local maximum or minimum occurs where the slope is zero, i.e. V = 0. If the shear jumps across zero at a point load, the moment peaks there even though V is never exactly zero in either smooth interval. The slope of the BMD is largest where the shear is largest, but that is not where the moment peaks."
    },
    {
      id: "q4",
      type: "mcq",
      prompt: "A cantilever of length 3 m carries a uniformly distributed load of 8 kN/m over its full length. The bending moment at the fixed end is:",
      options: [
        "24 kN·m, sagging",
        "36 kN·m, hogging",
        "72 kN·m, hogging",
        "72 kN·m, sagging"
      ],
      correct: 1,
      explain: "For a cantilever with a full-span UDL, M = −wL²/2 = −8 × 9/2 = −36 kN·m. The negative sign means hogging: the top of the cantilever is in tension. The option 24 kN·m is wL (the total load, not a moment); 72 kN·m is wL² without the factor 1/2. A cantilever under downward load always hogs at the fixed end."
    },
    {
      id: "q5",
      type: "multi",
      prompt: "Select ALL statements that are true.",
      options: [
        "A point load causes a vertical jump in the shear-force diagram.",
        "A uniformly distributed load produces a parabolic bending-moment diagram.",
        "An applied couple causes a vertical jump in the shear-force diagram.",
        "The slope of the bending-moment diagram at a section equals the shear force there.",
        "The bending moment is always maximum at midspan."
      ],
      correct: [0, 1, 3],
      explain: "A point load jumps the shear and kinks the moment. A UDL gives a linear shear and a parabolic moment. An applied couple jumps the moment but leaves the shear unchanged, so the third statement is false. V = dM/dx makes the fourth statement true. The fifth is false in general: the peak is where V = 0 or changes sign, which is at midspan only for a symmetric load on a simply supported beam."
    },
    {
      id: "q6",
      type: "tf",
      prompt: "An applied couple causes a vertical jump in the bending-moment diagram but does not change the shear-force diagram.",
      options: ["True", "False"],
      correct: 0,
      explain: "True. A pure couple has no vertical resultant, so the shear is unaffected. It does contribute a concentrated moment at its location, so the bending moment jumps by the magnitude of the couple. This is why a bracket, a cantilever stub or an eccentric load transferred to a beam produces a step in the BMD."
    },
    {
      id: "q7",
      type: "tf",
      prompt: "At a point load, the bending-moment diagram has a vertical jump.",
      options: ["True", "False"],
      correct: 1,
      explain: "False. At a point load the shear-force diagram jumps vertically by the magnitude of the load, while the bending-moment diagram is continuous but changes slope — a kink. A vertical jump in the bending-moment diagram is caused by an applied couple, not by a point load."
    },
    {
      id: "q8",
      type: "short",
      prompt: "A simply supported beam of span 8 m carries a uniformly distributed load of 10 kN/m over its full length. Calculate the maximum bending moment in kN·m.",
      unit: "kN·m",
      answers: [{ value: 80, tol: 1 }],
      explain: "Mmax = wL²/8 = 10 × 8²/8 = 10 × 64/8 = 80 kN·m at midspan. The reactions are wL/2 = 40 kN each, and the shear is zero at midspan. Check by the area method: the left triangle of the SFD has area ½ × 40 × 4 = 80 kN·m, equal to the moment at midspan."
    },
    {
      id: "q9",
      type: "short",
      prompt: "A simply supported beam of span 6 m carries a point load of 30 kN at 2 m from the left support. Calculate the maximum bending moment in kN·m.",
      unit: "kN·m",
      answers: [{ value: 40, tol: 1 }],
      explain: "Use Mmax = Wab/L with a = 2 m and b = 4 m: Mmax = 30 × 2 × 4/6 = 40 kN·m, directly under the load. The reactions are R_A = Wb/L = 30 × 4/6 = 20 kN and R_B = Wa/L = 30 × 2/6 = 10 kN. Check: M at 2 m = 20 × 2 = 40 kN·m. The maximum is not at midspan, because the load is not central."
    },
    {
      id: "q10",
      type: "mcq",
      prompt: "An overhanging beam has a sagging moment of +30 kN·m in the span and a hogging moment of −20 kN·m over the support. Which statement is correct?",
      options: [
        "A point of contraflexure lies between the two sections, where the moment changes sign.",
        "The maximum absolute bending moment is 20 kN·m.",
        "The beam never reaches zero bending moment.",
        "The shear force is zero at the point of contraflexure."
      ],
      correct: 0,
      explain: "The bending moment changes from +30 to −20, so by continuity it passes through zero somewhere between the two sections: that is the point of contraflexure. The maximum absolute moment is 30 kN·m (at the sagging peak), not 20. The shear at a contraflexure is generally not zero — the moment is zero, but the shear is whatever the loading produces there."
    }
  ]
};
