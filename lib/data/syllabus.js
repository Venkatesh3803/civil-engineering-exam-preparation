/* ============================================================
   SYLLABUS DATA
   Extracted from: "NOTIFN. 04-OG-HM-2026-MANAGERHMWSSB.pdf"
   Paper II — Civil Engineering (Degree Level)
   Subjects 1–11 are reproduced from the notification.
   Only Strength of Materials is authorised for development.
   ============================================================ */

window.SYLLABUS = {
  exam: {
    board: "HMWSSB",
    role: "Manager (Civil)",
    paper: "Paper II — Civil Engineering (Degree Level)",
    source: "NOTIFN. 04-OG-HM-2026-MANAGERHMWSSB.pdf"
  },

  subjects: [
    {
      id: "bm",
      no: 1,
      title: "Building Materials & Construction",
      short: "Building Materials",
      status: "upcoming",
      summary: "Bricks, stones, cement, aggregates, mortar, concrete and admixtures — classification, properties and IS specifications.",
      topics: [
        "Bricks — classification & properties",
        "Stones — quarrying, dressing & polishing",
        "Cement — grades, types, IS specs",
        "Aggregates — coarse & fine, IS specs",
        "Cement mortar — proportions & applications",
        "Concrete — constituents, grades, mix proportioning",
        "Fresh & hardened concrete properties",
        "Admixtures — types & action"
      ]
    },
    {
      id: "som",
      no: 2,
      title: "Strength of Materials & Theory of Structures",
      short: "Strength of Materials",
      status: "active",
      summary: "Stress, strain and elastic constants; compound bars and temperature stresses; shear force and bending moment; principal stresses and Mohr's circle; bending and shear stresses; torsion; springs; deflections; cylinders; trusses; energy theorems; and the classical methods of structural analysis.",
      syllabusQuote: "Simple stresses and strains, elastic constants and relationship between them; Compound bars; Temperature stresses; Shear forces and bending moment diagrams for beams; Principal stresses and Mohr's circle of stress, Theory of bending and bending stresses; Shear stress distribution; Theory of torsion; Springs; Deflections of beams; Thin and thick cylinders; Analysis of trusses, Betti-Maxwell theorem; Shear center and unsymmetrical bending. — Theory of Structures: Direct and bending stresses; Columns and struts; Strain energy method; Moving loads and influence lines; Arches and suspension bridges; Static and kinematic indeterminacy; Moment distribution, Slope deflection, and Kani's methods applied to continuous beams and portal frames; matrix methods of analysis.",
      parts: [
        {
          id: "sm",
          title: "Part A — Strength of Materials",
          note: "Behaviour of individual members: stress, strain, and deformation.",
          topics: [
            {
              id: "som-01",
              no: 1,
              title: "Simple Stresses & Strains",
              subtitle: "Normal stress, strain, Hooke's law, elastic constants, Poisson's ratio and the stress–strain diagram.",
              chips: ["σ = P/A", "Hooke's law", "E, G, K, μ", "Stress–strain curve"],
              minutes: 95,
              status: "available"
            },
            {
              id: "som-02",
              no: 2,
              title: "Compound Bars & Temperature Stresses",
              subtitle: "Load sharing between parallel members, compatibility of deformation, and stresses induced by restrained thermal expansion.",
              chips: ["Compatibility", "Modular ratio", "σ = EαΔT", "Partial restraint"],
              minutes: 85,
              status: "available"
            },
            {
              id: "som-03",
              no: 3,
              title: "Shear Force & Bending Moment Diagrams",
              subtitle: "Internal force resultants in beams, sign conventions, and diagram construction for point loads, UDL and moments.",
              chips: ["SFD", "BMD", "w = dV/dx", "Contraflexure"],
              minutes: 110,
              status: "available"
            },
            {
              id: "som-04",
              no: 4,
              title: "Principal Stresses & Mohr's Circle",
              subtitle: "Stress transformation, principal planes, maximum shear, and the graphical construction of Mohr's circle.",
              chips: ["σ₁, σ₂", "2θ", "τmax", "Combined loading"],
              minutes: 100,
              status: "available"
            },
            {
              id: "som-05",
              no: 5,
              title: "Theory of Bending & Bending Stresses",
              subtitle: "Euler–Bernoulli flexure, the neutral axis, section modulus, and design of beams for bending.",
              chips: ["M/I = σ/y", "Section modulus", "Neutral axis", "Composite sections"],
              minutes: 100,
              status: "available"
            },
            {
              id: "som-06",
              no: 6,
              title: "Shear Stress Distribution in Beams",
              subtitle: "Transverse shear, the shear formula, and distribution across rectangular, circular, I and T sections.",
              chips: ["τ = VQ/Ib", "Parabolic", "I-sections", "Shear flow"],
              minutes: 85,
              status: "available"
            },
            {
              id: "som-07",
              no: 7,
              title: "Theory of Torsion",
              subtitle: "Circular shafts under torque, the torsion equation, power transmission, and hollow vs solid sections.",
              chips: ["T/J = τ/r", "Polar modulus", "Power", "Shaft design"],
              minutes: 95,
              status: "available"
            },
            {
              id: "som-08",
              no: 8,
              title: "Springs",
              subtitle: "Closed and open coiled helical springs, stiffness, axial and twisting loads, and spring combinations.",
              chips: ["k = Gd⁴/8D³n", "Wahl factor", "Series & parallel", "Leaf springs"],
              minutes: 80,
              status: "available"
            },
            {
              id: "som-09",
              no: 9,
              title: "Deflections of Beams",
              subtitle: "Double integration, Macaulay's method, moment-area theorems, and standard deflection formulae.",
              chips: ["EI y″ = M", "Macaulay", "Moment-area", "Standard cases"],
              minutes: 120,
              status: "planned"
            },
            {
              id: "som-10",
              no: 10,
              title: "Thin & Thick Cylinders",
              subtitle: "Hoop and longitudinal stresses in thin shells; Lamé's equations for thick cylinders and compound cylinders.",
              chips: ["σh = pd/2t", "Lamé", "Shrink fit", "Bursting"],
              minutes: 95,
              status: "planned"
            },
            {
              id: "som-11",
              no: 11,
              title: "Analysis of Trusses",
              subtitle: "Perfect, deficient and redundant trusses; method of joints, method of sections, and zero-force members.",
              chips: ["Method of joints", "Sections", "Zero-force", "Determinacy"],
              minutes: 95,
              status: "planned"
            },
            {
              id: "som-12",
              no: 12,
              title: "Betti–Maxwell Reciprocal Theorem",
              subtitle: "Reciprocal displacements, influence coefficients, and their use in indeterminate analysis.",
              chips: ["δij = δji", "Maxwell", "Betti", "Unit load"],
              minutes: 60,
              status: "planned"
            },
            {
              id: "som-13",
              no: 13,
              title: "Shear Centre & Unsymmetrical Bending",
              subtitle: "Shear centre of thin-walled sections, product of inertia, and bending about non-principal axes.",
              chips: ["Shear centre", "Ixy", "Principal axes", "Thin-walled"],
              minutes: 80,
              status: "planned"
            }
          ]
        },
        {
          id: "tos",
          title: "Part B — Theory of Structures",
          note: "Behaviour of complete structural systems and classical analysis methods.",
          topics: [
            {
              id: "som-14",
              no: 14,
              title: "Direct & Bending Stresses",
              subtitle: "Combined axial and bending stress, eccentric loading, and the middle-third rule for masonry.",
              chips: ["P/A ± My/I", "Eccentricity", "Middle third", "Kern"],
              minutes: 85,
              status: "planned"
            },
            {
              id: "som-15",
              no: 15,
              title: "Columns & Struts",
              subtitle: "Effective length, Euler buckling, Rankine–Gordon formula, and design of compression members.",
              chips: ["Euler", "Rankine", "Slenderness", "Buckling"],
              minutes: 100,
              status: "planned"
            },
            {
              id: "som-16",
              no: 16,
              title: "Strain Energy Method",
              subtitle: "Strain energy and resilience, Castigliano's theorems, and deflection of trusses and frames.",
              chips: ["U = P²L/2AE", "Castigliano", "Resilience", "Unit load"],
              minutes: 95,
              status: "planned"
            },
            {
              id: "som-17",
              no: 17,
              title: "Moving Loads & Influence Lines",
              subtitle: "Influence lines for beams and trusses, absolute maximum bending moment, and rolling load analysis.",
              chips: ["ILD", "Max BM", "Shear", "Trusses"],
              minutes: 100,
              status: "planned"
            },
            {
              id: "som-18",
              no: 18,
              title: "Arches & Suspension Bridges",
              subtitle: "Three-hinged and two-hinged arches, thrust and BM, and the statics of suspension cables.",
              chips: ["Hinged arches", "Horizontal thrust", "Cables", "Parabola"],
              minutes: 95,
              status: "planned"
            },
            {
              id: "som-19",
              no: 19,
              title: "Static & Kinematic Indeterminacy",
              subtitle: "Degree of indeterminacy, stability, and the choice of force vs displacement methods.",
              chips: ["DSI", "DKI", "Stability", "Released structures"],
              minutes: 70,
              status: "planned"
            },
            {
              id: "som-20",
              no: 20,
              title: "Moment Distribution Method",
              subtitle: "Stiffness, distribution and carry-over factors; analysis of continuous beams and portal frames.",
              chips: ["Distribution", "Carry-over", "Sway", "Frames"],
              minutes: 115,
              status: "planned"
            },
            {
              id: "som-21",
              no: 21,
              title: "Slope Deflection Method",
              subtitle: "Slope-deflection equations, sign conventions, and analysis with side sway.",
              chips: ["θ, δ", "FEM", "Sway", "Frames"],
              minutes: 110,
              status: "planned"
            },
            {
              id: "som-22",
              no: 22,
              title: "Kani's Method",
              subtitle: "Rotation contribution method for continuous beams and portal frames, with and without sway.",
              chips: ["Rotation factor", "Iteration", "Sway", "Portal frames"],
              minutes: 100,
              status: "planned"
            },
            {
              id: "som-23",
              no: 23,
              title: "Matrix Methods of Analysis",
              subtitle: "Flexibility and stiffness matrices, member transformation, and computer-oriented structural analysis.",
              chips: ["Stiffness", "Flexibility", "Transformation", "Assembly"],
              minutes: 110,
              status: "planned"
            }
          ]
        }
      ]
    },
    {
      id: "ccs",
      no: 3,
      title: "Cement Concrete & Steel Structures",
      short: "Concrete & Steel",
      status: "upcoming",
      summary: "Working stress and limit state design, RC beams, slabs, columns, footings, retaining walls, tanks, steel connections, plate girders, prestressed concrete and plastic analysis.",
      topics: [
        "Materials, permissible stresses, IS specs",
        "Working stress method",
        "Limit state method — stress block parameters",
        "Design of beams, slabs, columns, footings",
        "Design for shear and torsion",
        "Retaining walls, water tanks, T-beam slab bridges",
        "Yield line theory",
        "Steel sections, riveted & welded joints",
        "Simple & compound beams and columns",
        "Column bases, roof trusses, plate & gantry girders",
        "Bearings & plastic analysis",
        "Prestressed concrete — concepts, losses, analysis"
      ]
    },
    {
      id: "fm",
      no: 4,
      title: "Fluid Mechanics & Hydraulics",
      short: "Fluid Mechanics",
      status: "upcoming",
      summary: "Fluid properties, manometry, kinematics, dynamics, pipe flow, open channel flow, boundary layers, dimensional analysis, turbines and pumps.",
      topics: [
        "Fluid properties & pressure measurement",
        "Fluid kinematics — stream function, potential, flow nets",
        "Continuity, Bernoulli, impulse–momentum",
        "Laminar & turbulent pipe flow, Darcy–Weisbach",
        "Water hammer & compressible flow",
        "Open channel flow — Froude number, GVF, hydraulic jump",
        "Boundary layer & separation",
        "Dimensional analysis & similarity",
        "Hydraulic turbines",
        "Centrifugal pumps"
      ]
    },
    {
      id: "hwr",
      no: 5,
      title: "Hydrology & Water Resources Engineering",
      short: "Hydrology & Water Resources",
      status: "upcoming",
      summary: "Hydrological cycle, rainfall, infiltration, runoff, flood estimation, groundwater, irrigation, dams, spillways, canals, weirs and hydropower.",
      topics: [
        "Hydrological cycle & rainfall",
        "Infiltration & runoff",
        "Flood hydrograph, rational formula, unit hydrograph, Gumbel",
        "Groundwater — aquifers, Darcy's law, wells",
        "Irrigation — duty, delta, consumptive use",
        "Dams — gravity & earth dam design",
        "Spillways & energy dissipation",
        "Canals — Kennedy, Lacey, lining",
        "Weirs, seepage theory, canal falls",
        "Cross drainage works & hydropower"
      ]
    },
    {
      id: "env",
      no: 6,
      title: "Environmental Engineering",
      short: "Environmental",
      status: "upcoming",
      summary: "Water demand and treatment, distribution networks, sewerage, wastewater treatment, solid waste, air and noise pollution.",
      topics: [
        "Water demand & population forecasting",
        "Coagulation, sedimentation, filtration, disinfection",
        "Distribution systems & Hardy Cross",
        "Sewerage systems & sewer design",
        "BOD, COD & stream self-purification",
        "Sewage treatment units",
        "Sludge digestion & septic tanks",
        "Municipal solid waste management",
        "Air & noise pollution"
      ]
    },
    {
      id: "tr",
      no: 7,
      title: "Transportation Engineering",
      short: "Transportation",
      status: "upcoming",
      summary: "Highway classification and geometry, traffic engineering, pavement design, railway engineering and airport engineering.",
      topics: [
        "Highway classification & alignment",
        "Geometric design & cross-section elements",
        "Traffic surveys, intersections, signals",
        "Pavement types & design concepts",
        "Railway permanent way, creep, superelevation",
        "Points, crossings & turnouts",
        "Airport site selection & runway design",
        "Wind rose & runway length corrections"
      ]
    },
    {
      id: "soil",
      no: 8,
      title: "Soil Mechanics & Foundation Engineering",
      short: "Soil & Foundations",
      status: "upcoming",
      summary: "Index properties, classification, permeability, consolidation, shear strength, earth pressure, foundations, piles, cofferdams and engineering geology.",
      topics: [
        "Physical properties & classification",
        "Permeability, seepage & compaction",
        "Consolidation & settlement",
        "Shear strength & Mohr's circle",
        "Earth pressure & slope stability",
        "Site investigation & stress distribution",
        "Bearing capacity & foundations",
        "Piles, expansive soils, cofferdams & caissons",
        "Engineering geology & hazards"
      ]
    },
    {
      id: "est",
      no: 9,
      title: "Estimation, Costing & Construction Management",
      short: "Estimation & Costing",
      status: "upcoming",
      summary: "Detailed and approximate estimates, earthwork computation, specifications and schedule of rates.",
      topics: [
        "Abstract & detailed estimates",
        "Centre-line and long/short wall methods",
        "Earthwork — mid-ordinate, trapezoidal, prismoidal",
        "Specifications & schedule of rates",
        "Plinth area & cubic rate estimates"
      ]
    },
    {
      id: "cm",
      no: 10,
      title: "Construction Management",
      short: "Construction Management",
      status: "upcoming",
      summary: "Project types, tendering and contracts, planning and network analysis using PERT and CPM.",
      topics: [
        "Types of construction projects",
        "Tendering & construction contracts",
        "PERT & CPM network analysis"
      ]
    },
    {
      id: "surv",
      no: 11,
      title: "Surveying",
      short: "Surveying",
      status: "upcoming",
      summary: "Chain, compass, levelling, theodolite and curve surveying; EDM, total station, GPS and GIS fundamentals.",
      topics: [
        "Principles & classification of surveying",
        "Chain & compass surveying",
        "Levelling & contouring",
        "Theodolite surveying & curves",
        "EDM, total station, GPS & GIS"
      ]
    }
  ],

  /* ---------- derived helpers ---------- */
  getSubject(id) {
    return this.subjects.find(s => s.id === id) || null;
  },

  getTopic(id) {
    for (const s of this.subjects) {
      if (!s.parts) continue;
      for (const p of s.parts) {
        const t = p.topics.find(t => t.id === id);
        if (t) return Object.assign({}, t, { subjectId: s.id, partId: p.id, partTitle: p.title });
      }
    }
    return null;
  },

  allTopics(subjectId) {
    const s = this.getSubject(subjectId || "som");
    if (!s || !s.parts) return [];
    return s.parts.flatMap(p => p.topics.map(t => Object.assign({}, t, { partId: p.id, partTitle: p.title })));
  },

  totalTopics(subjectId) {
    return this.allTopics(subjectId).length;
  }
};
