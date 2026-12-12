/* ============================================================
   QUIZ — Topic som-02
   Types: mcq (single), multi (multiple correct), tf, short
   ============================================================ */

window.QUIZ_SOM02 = {
  title: "Knowledge Check — Compound Bars & Temperature Stresses",
  pass: 70,
  questions: [
    {
      id: "q1",
      type: "mcq",
      prompt: "A steel bar and a concrete bar of equal length and equal cross-sectional area are bonded in parallel and carry an axial compressive load. Which statement is correct?",
      options: [
        "Both carry the same stress because they have the same area.",
        "The steel carries a larger share of the load because its modulus is higher.",
        "The concrete carries the larger share because it is in compression.",
        "The share of load cannot be determined without knowing the length."
      ],
      correct: 1,
      explain: "Parallel members have equal strain, so σ_s = E_s ε and σ_c = E_c ε. Since E_s ≈ 200 GPa and E_c ≈ 25 GPa, the steel stress is about eight times the concrete stress, and with equal areas it carries about eight times the load. Area alone does not determine load share — axial rigidity AE does. The length cancels because both members have the same length."
    },
    {
      id: "q2",
      type: "mcq",
      prompt: "A 300 × 300 mm reinforced-concrete column has 1% steel by gross area and carries 1000 kN. Taking E_s = 200 GPa and E_c = 25 GPa, the concrete stress is closest to:",
      options: ["9.3 MPa", "10.4 MPa", "11.1 MPa", "83.1 MPa"],
      correct: 1,
      explain: "A_g = 90 000 mm², A_s = 0.01 × 90 000 = 900 mm², A_c = 89 100 mm², m = 8. A_eq = 89 100 + 8(900) = 96 300 mm². σ_c = 1 000 000/96 300 = 10.38 MPa. The steel stress is mσ_c = 83.1 MPa. Option 11.1 MPa comes from dividing the load by the gross area alone (1 000 000/90 000), which ignores the steel and overstates the concrete stress; 9.3 MPa results from a mistaken area or modular ratio. Neither is the stress in the concrete of the real composite section."
    },
    {
      id: "q3",
      type: "mcq",
      prompt: "A steel bar is fully restrained at both ends. It is heated by 50 °C. Taking E = 200 GPa and α = 12 × 10⁻⁶/°C, the thermal stress is:",
      options: ["0 MPa", "60 MPa compression", "120 MPa compression", "240 MPa compression"],
      correct: 2,
      explain: "For full restraint, σ = EαΔT = 200 000 × 12 × 10⁻⁶ × 50 = 120 MPa. Heating produces compression because the bar is prevented from expanding. The length of the bar does not appear in the formula. 60 MPa would correspond to a 25 °C change; 240 MPa to a 100 °C change or to using E = 400 GPa."
    },
    {
      id: "q4",
      type: "mcq",
      prompt: "For a fully restrained bar, the thermal stress σ = EαΔT does NOT depend on which of the following?",
      options: ["The modulus E", "The coefficient α", "The temperature change ΔT", "The length L"],
      correct: 3,
      explain: "The free expansion αΔTL and the elastic shortening PL/AE are both proportional to L; the length cancels when the two are equated. The stress depends only on the material (E, α) and the temperature change. The force, P = σA, does depend on the area, but not on the length either."
    },
    {
      id: "q5",
      type: "multi",
      prompt: "Select ALL statements that are true.",
      options: [
        "In a parallel compound bar, all members have the same strain.",
        "In a series arrangement, the deformations of the members add.",
        "The load carried by each member is proportional to its area alone.",
        "In a bonded steel–copper bar heated uniformly, the copper (higher α) tends to go into compression.",
        "A free bar heated uniformly develops thermal stress."
      ],
      correct: [0, 1, 3],
      explain: "Parallel members share strain and their forces add; series members share force and their deformations add. Load share is proportional to AE, not area alone. In a bonded pair the higher-α material wants to expand more and is restrained, so it goes into compression. A free bar develops strain but no stress."
    },
    {
      id: "q6",
      type: "tf",
      prompt: "If the available gap at the end of a heated bar is larger than the free thermal expansion, the thermal stress is zero.",
      options: ["True", "False"],
      correct: 0,
      explain: "True. The bar expands freely across the full gap and never bears on the support, so no restraint and no stress develop. Only when αΔTL exceeds g does the bar contact the support and become partially restrained. Checking this inequality first prevents the common error of applying σ = E(αΔT − g/L) to a case where the gap has not closed."
    },
    {
      id: "q7",
      type: "tf",
      prompt: "In a compound bar, the material with the larger cross-sectional area always carries the larger share of the load.",
      options: ["True", "False"],
      correct: 1,
      explain: "False. Load share is proportional to axial rigidity AE, not area. A small-area steel member can carry more load than a large-area aluminium member if A_sE_s > A_alE_al. In the module example, a 314 mm² steel rod carries about half the load of a 100 kN assembly because its AE is almost equal to that of an 876 mm² aluminium tube."
    },
    {
      id: "q8",
      type: "short",
      prompt: "A steel bar is fully restrained and heated by 40 °C. Take E = 200 GPa and α = 12 × 10⁻⁶/°C. Calculate the thermal stress in MPa.",
      unit: "MPa",
      answers: [{ value: 96, tol: 1.5 }],
      explain: "σ = EαΔT = 200 000 × 12 × 10⁻⁶ × 40 = 96 MPa. The sign is compressive. A useful shortcut: for steel, Eα ≈ 2.4 MPa per °C, so a 40 °C change gives about 96 MPa. This is a substantial fraction of mild-steel yield (250 MPa), which is why restrained steel members are designed for thermal effects."
    },
    {
      id: "q9",
      type: "short",
      prompt: "A 400 × 400 mm column carries 1200 kN. It has 1% steel by gross area. Taking m = 8, calculate the concrete stress in MPa (one decimal place).",
      unit: "MPa",
      answers: [{ value: 7.0, tol: 0.2 }],
      explain: "A_g = 160 000 mm²; A_s = 1600 mm²; A_c = 158 400 mm². A_eq = 158 400 + 8(1600) = 158 400 + 12 800 = 171 200 mm². σ_c = 1 200 000/171 200 = 7.01 MPa. The steel stress is 8 × 7.01 = 56.1 MPa. Check: 7.01 × 158 400 + 56.1 × 1600 ≈ 1 110 000 + 89 760 = 1 199 760 N ✓."
    },
    {
      id: "q10",
      type: "mcq",
      prompt: "A steel bar (A = 500 mm², E = 200 GPa, α = 12 × 10⁻⁶/°C) is bonded to a copper bar (A = 800 mm², E = 100 GPa, α = 17 × 10⁻⁶/°C). The assembly is heated by 50 °C with no external load. The stress in the copper is closest to:",
      options: ["22.2 MPa tension", "22.2 MPa compression", "13.9 MPa tension", "13.9 MPa compression"],
      correct: 3,
      explain: "The differential free expansion is (17 − 12) × 10⁻⁶ × 50 = 250 × 10⁻⁶. The flexibility sum is 1/(500 × 200 000) + 1/(800 × 100 000) = 2.25 × 10⁻⁸ N⁻¹. Hence P = 250 × 10⁻⁶/2.25 × 10⁻⁸ = 11.11 kN. Copper has the higher α, so it is compressed: σ_cu = 11 111/800 = 13.9 MPa compression. The steel is in tension at 11 111/500 = 22.2 MPa. The two forces are equal and opposite, so the bar is in self-equilibrium."
    }
  ]
};
