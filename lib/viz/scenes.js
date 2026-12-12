/* ============================================================
   THREE.JS VISUALISATIONS
   Scenes:
     1. Axial bar in tension/compression (live σ, ε, δ)
     2. Composite (steel + concrete) column load sharing
   ============================================================ */

window.Scenes = (function () {

  const MATERIALS = {
    steel:     { name: "Steel",     E: 200e9, yield: 250e6, mu: 0.30, alpha: 12e-6, color: 0x9fb7c2 },
    concrete:  { name: "Concrete",  E: 25e9,  yield: 30e6,  mu: 0.20, alpha: 10e-6, color: 0xb9b6a8 },
    aluminium: { name: "Aluminium", E: 70e9,  yield: 240e6, mu: 0.33, alpha: 23e-6, color: 0xc2cbd1 }
  };

  function webglAvailable() {
    try {
      const c = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl")));
    } catch (e) { return false; }
  }

  function baseScene(container, opts) {
    const viz = container.closest(".viz") || container.parentElement;
    const stage = container;
    const fallback = viz.querySelector(".viz-fallback");

    if (!window.THREE || !webglAvailable()) {
      if (fallback) { fallback.style.display = "flex"; }
      return null;
    }

    const w = stage.clientWidth || 600;
    const h = stage.clientHeight || 320;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (e) {
      if (fallback) fallback.style.display = "flex";
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = "block";
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x08161e, 14, 30);

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
    camera.position.set(6.4, 3.9, 7.6);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 5;
    controls.maxDistance = 20;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.target.set(1.6, 0.2, 0);

    scene.add(new THREE.AmbientLight(0xa8c4d2, 0.75));
    const key = new THREE.DirectionalLight(0xffffff, 1.05);
    key.position.set(6, 10, 7);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6fb3d0, 0.55);
    rim.position.set(-8, 3, -6);
    scene.add(rim);
    const warm = new THREE.PointLight(0xe0a466, 0.7, 22);
    warm.position.set(4, 1, 5);
    scene.add(warm);

    const grid = new THREE.GridHelper(18, 18, 0x2a5568, 0x173440);
    grid.position.y = -1.8;
    grid.material.transparent = true;
    grid.material.opacity = 0.55;
    scene.add(grid);

    const ro = new ResizeObserver(() => {
      const nw = stage.clientWidth, nh = stage.clientHeight;
      if (!nw || !nh) return;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    });
    ro.observe(stage);

    return { viz, stage, renderer, scene, camera, controls, ro, w, h };
  }

  /* ============================================================
     1. AXIAL BAR
     ============================================================ */
  function axialBar(container) {
    const base = baseScene(container);
    if (!base) return { destroy() {} };
    const { viz, scene, camera, renderer, controls, ro } = base;

    const L_DISPLAY = 4;
    let mat = MATERIALS.steel;
    let state = {
      P: 50,          // kN
      d: 20,          // mm
      L: 3000,        // mm
      playing: false,
      phase: 0,
      applied: 1,
      targetStrain: 0,
      displayStrain: 0,
      destroyed: false
    };

    /* wall */
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x1b3a48, roughness: 0.85, metalness: 0.15 });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.4, 2.6), wallMat);
    wall.position.set(-0.12, 0.15, 0);
    scene.add(wall);
    const wallEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(wall.geometry),
      new THREE.LineBasicMaterial({ color: 0x3d6d80, transparent: true, opacity: 0.8 })
    );
    wallEdges.position.copy(wall.position);
    scene.add(wallEdges);

    // hatch lines on wall face
    const hatch = new THREE.Group();
    for (let i = -2; i <= 2; i++) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(0.02, 0.06, 1.9),
        new THREE.MeshBasicMaterial({ color: 0x2f5c6f })
      );
      line.position.set(-0.21, i * 0.6, 0);
      hatch.add(line);
    }
    scene.add(hatch);

    /* bar group with left pivot */
    const barGroup = new THREE.Group();
    scene.add(barGroup);

    const initialH = 0.78;
    const barGeo = new THREE.BoxGeometry(L_DISPLAY, 0.78, 0.78);
    barGeo.translate(L_DISPLAY / 2, 0, 0);
    const barMat = new THREE.MeshStandardMaterial({
      color: 0x8fb2c0, roughness: 0.35, metalness: 0.55,
      emissive: 0x0d2b3a, emissiveIntensity: 0.5
    });
    const bar = new THREE.Mesh(barGeo, barMat);
    bar.position.y = 0.15;
    barGroup.add(bar);

    /* ghost of the original, undeformed bar */
    const ghost = new THREE.LineSegments(
      new THREE.EdgesGeometry(barGeo),
      new THREE.LineBasicMaterial({ color: 0xe8b071, transparent: true, opacity: 0.28, depthWrite: false })
    );
    ghost.position.y = 0.15;
    scene.add(ghost);

    const barEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(barGeo),
      new THREE.LineBasicMaterial({ color: 0xcfe6ee, transparent: true, opacity: 0.5 })
    );
    barEdges.position.copy(bar.position);
    barGroup.add(barEdges);

    // longitudinal reference lines along the bar
    const refLines = new THREE.Group();
    [-1, 1].forEach(sy => {
      [-1, 1].forEach(sz => {
        const g = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0.02, sy * initialH / 2, sz * initialH / 2),
          new THREE.Vector3(L_DISPLAY, sy * initialH / 2, sz * initialH / 2)
        ]);
        refLines.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xe0a466, transparent: true, opacity: 0.65 })));
      });
    });
    refLines.position.y = 0.15;
    barGroup.add(refLines);

    /* end plate + arrow */
    const plateMat = new THREE.MeshStandardMaterial({ color: 0xd9a45e, roughness: 0.5, metalness: 0.35 });
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.5, 1.5), plateMat);
    plate.position.y = 0.15;
    scene.add(plate);

    const arrowDir = new THREE.Vector3(1, 0, 0);
    const arrow = new THREE.ArrowHelper(arrowDir, new THREE.Vector3(1, 0.15, 0), 1.2, 0xe0a466, 0.26, 0.15);
    scene.add(arrow);

    const loadLabel = new THREE.Vector3();

    /* readout refs */
    const q = sel => viz.querySelector(sel);
    const out = {
      P: q('[data-out="P"]'), d: q('[data-out="d"]'), L: q('[data-out="L"]'),
      A: q('[data-out="A"]'), stress: q('[data-out="stress"]'),
      strain: q('[data-out="strain"]'), delta: q('[data-out="delta"]'),
      badge: q('[data-out="badge"]'), mat: q('[data-out="mat"]')
    };

    function compute() {
      const A = Math.PI * state.d * state.d / 4;             // mm²
      const Pn = state.P * 1000 * state.applied;             // N
      const sigma = A > 0 ? Pn / A : 0;                      // MPa (N/mm²)
      const eps = sigma / (mat.E / 1e6);                     // mm/mm
      const delta = eps * state.L;                           // mm
      return { A, Pn, sigma, eps, delta };
    }

    function setColor(ratio) {
      const c = new THREE.Color();
      if (ratio <= 1) {
        c.set(0x4f9fbd).lerp(new THREE.Color(0xe0a466), Math.max(0, ratio - 0.45) / 0.55);
      } else {
        c.set(0xe0a466).lerp(new THREE.Color(0xc0553f), Math.min(1, (ratio - 1) / 0.6));
      }
      barMat.color.copy(c);
      barMat.emissive.copy(c).multiplyScalar(0.12);
    }

    function refreshUI(r) {
      if (out.P) out.P.textContent = (state.P * state.applied).toFixed(0) + " kN";
      if (out.d) out.d.textContent = state.d.toFixed(0) + " mm";
      if (out.L) out.L.textContent = (state.L / 1000).toFixed(1) + " m";
      if (out.A) out.A.textContent = r.A.toFixed(0) + " mm²";
      if (out.stress) out.stress.textContent = r.sigma.toFixed(1) + " MPa";
      if (out.strain) out.strain.textContent = (r.eps * 1e6).toFixed(0) + " με";
      if (out.delta) out.delta.textContent = r.delta.toFixed(2) + " mm";
      if (out.mat) out.mat.textContent = mat.name;
      if (out.badge) {
        const ratio = r.sigma / (mat.yield / 1e6);
        const mode = ratio > 1 ? "beyond elastic limit" : "elastic";
        out.badge.innerHTML = "σ / σ<sub>y</sub> = <b>" + ratio.toFixed(2) + "</b><br>" + mode;
      }
    }

    function apply() {
      const r = compute();
      const ratio = r.sigma / (mat.yield / 1e6);

      // visual strain exaggerated for visibility
      const exag = 55;
      const vis = Math.max(-0.12, Math.min(0.12, r.eps * exag));
      state.targetStrain = vis;

      setColor(ratio);
      refreshUI(r);

      // lateral contraction (Poisson) exaggerated consistently
      const lateral = 1 - mat.mu * vis * 1.4;
      bar.scale.y = lateral;
      bar.scale.z = lateral;

      const endX = L_DISPLAY * (1 + state.displayStrain);
      plate.position.x = endX + 0.06;
      plate.scale.y = plate.scale.z = lateral;
      arrow.position.set(endX + 0.18, 0.15, 0);
      const loadLen = 0.55 + 0.75 * (state.P * state.applied / 100);
      arrow.setLength(Math.max(0.35, loadLen), 0.24, 0.14);
      arrow.setColor(new THREE.Color(ratio > 1 ? 0xc0553f : 0xe0a466));
    }

    /* bind sliders */
    function bindRange(key, fn) {
      const el = viz.querySelector('[data-in="' + key + '"]');
      if (!el) return;
      el.addEventListener("input", () => {
        state[key] = parseFloat(el.value);
        state.playing = false;
        syncPlayBtn();
        apply();
      });
      fn && fn(el);
    }
    bindRange("P"); bindRange("d"); bindRange("L");

    const matBtns = viz.querySelectorAll("[data-mat]");
    matBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        mat = MATERIALS[btn.dataset.mat] || MATERIALS.steel;
        matBtns.forEach(b => b.classList.toggle("on", b === btn));
        apply();
      });
      if (btn.dataset.mat === "steel") btn.classList.add("on");
    });

    const playBtn = viz.querySelector('[data-act="play"]');
    const resetBtn = viz.querySelector('[data-act="reset"]');
    function syncPlayBtn() {
      if (!playBtn) return;
      playBtn.innerHTML = state.playing ? "❚❚ Pause" : "▶ Animate loading";
      playBtn.classList.toggle("on", state.playing);
    }
    if (playBtn) playBtn.addEventListener("click", () => {
      state.playing = !state.playing;
      if (state.playing) state.phase = 0;
      syncPlayBtn();
    });
    if (resetBtn) resetBtn.addEventListener("click", () => {
      state.playing = false; state.phase = 0; state.applied = 1;
      state.displayStrain = 0; syncPlayBtn(); apply();
    });
    syncPlayBtn();

    /* render loop */
    let raf, last = performance.now();
    function loop(now) {
      if (state.destroyed) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (state.playing) {
        state.phase += dt * 1.15;
        state.applied = 0.5 - 0.5 * Math.cos(state.phase);
        const r = compute();
        state.targetStrain = Math.max(-0.12, Math.min(0.12, r.eps * 55));
        setColor(r.sigma / (mat.yield / 1e6));
        refreshUI(r);
        const endX = L_DISPLAY * (1 + state.displayStrain);
        const ratio = r.sigma / (mat.yield / 1e6);
        arrow.position.set(endX + 0.18, 0.15, 0);
        arrow.setLength(0.35 + 0.8 * (state.P * state.applied / 100), 0.24, 0.14);
        arrow.setColor(new THREE.Color(ratio > 1 ? 0xc0553f : 0xe0a466));
        plate.position.x = endX + 0.06;
      }
      state.displayStrain += (state.targetStrain - state.displayStrain) * Math.min(1, dt * 9);
      bar.scale.x = 1 + state.displayStrain;
      barEdges.scale.x = 1 + state.displayStrain;
      refLines.scale.x = 1 + state.displayStrain;

      controls.update();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    }
    apply();
    raf = requestAnimationFrame(loop);

    return {
      destroy() {
        state.destroyed = true;
        cancelAnimationFrame(raf);
        ro.disconnect();
        controls.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }

  /* ============================================================
     2. COMPOSITE COLUMN
     ============================================================ */
  function compositeBar(container) {
    const base = baseScene(container);
    if (!base) return { destroy() {} };
    const { viz, scene, camera, renderer, controls, ro } = base;
    camera.position.set(5.2, 4.2, 6.6);
    controls.target.set(0, 0.1, 0);

    const group = new THREE.Group();
    group.rotation.y = 1.35;
    scene.add(group);

    /* concrete sleeve — cutaway */
    const concGeo = new THREE.CylinderGeometry(1.25, 1.25, 2.6, 48, 1, false, 0, Math.PI * 1.55);
    const concMat = new THREE.MeshStandardMaterial({
      color: 0x9aa39e, roughness: 0.92, metalness: 0.05,
      side: THREE.DoubleSide, transparent: true, opacity: 0.96
    });
    const conc = new THREE.Mesh(concGeo, concMat);
    conc.position.y = 0.55;
    group.add(conc);

    const concEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(concGeo, 25),
      new THREE.LineBasicMaterial({ color: 0x5a6b6b, transparent: true, opacity: 0.35 })
    );
    concEdges.position.copy(conc.position);
    group.add(concEdges);

    /* steel core */
    const coreGeo = new THREE.CylinderGeometry(0.42, 0.42, 2.72, 28);
    const coreMat = new THREE.MeshStandardMaterial({ color: 0xd79a52, roughness: 0.32, metalness: 0.65 });
    const core = new THREE.Mesh(coreGeo, coreMat);
    core.position.y = 0.59;
    group.add(core);

    /* base + cap */
    const capMat = new THREE.MeshStandardMaterial({ color: 0x2a4757, roughness: 0.7, metalness: 0.3 });
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 3.2), capMat);
    basePlate.position.y = -0.85;
    scene.add(basePlate);
    const topPlate = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.14, 3.1), capMat);
    topPlate.position.y = 1.98;
    scene.add(topPlate);

    /* load arrows */
    const arrows = [];
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 0.85;
      const a = new THREE.ArrowHelper(new THREE.Vector3(0, -1, 0), new THREE.Vector3(x, 2.95, 0), 0.75, 0xe0a466, 0.2, 0.12);
      scene.add(a);
      arrows.push(a);
    }

    /* stress ring at mid height */
    const ringGeo = new THREE.RingGeometry(0.44, 1.22, 40, 1, 0, Math.PI * 1.55);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x4f9fbd, transparent: true, opacity: 0.18, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.6;
    group.add(ring);

    const q = sel => viz.querySelector(sel);
    const out = {
      P: q('[data-out="P"]'), As: q('[data-out="As"]'),
      sc: q('[data-out="sc"]'), ss: q('[data-out="ss"]'),
      share: q('[data-out="share"]'), tot: q('[data-out="tot"]')
    };

    let st = {
      P: parseFloat((viz.querySelector('[data-in="P"]') || {}).value) || 2000,
      ratio: parseFloat((viz.querySelector('[data-in="ratio"]') || {}).value) || 4
    }; // kN, steel %

    function apply() {
      const Es = 200e3, Ec = 25e3;      // MPa
      const m = Es / Ec;                 // modular ratio
      const p = st.ratio / 100;
      // Let total gross area = 160000 mm² (400 × 400), steel fraction p
      const Ag = 160000;
      const As = p * Ag;
      const Ac = Ag - As;
      const sigC = (st.P * 1000) / (Ac + m * As);
      const sigS = m * sigC;
      const Pc = sigC * Ac / 1000;
      const Ps = sigS * As / 1000;
      const share = st.P ? (Ps / st.P) * 100 : 0;

      if (out.P) out.P.textContent = st.P.toFixed(0) + " kN";
      if (out.As) out.As.textContent = st.ratio.toFixed(1) + " %";
      if (out.sc) out.sc.textContent = sigC.toFixed(2) + " MPa";
      if (out.ss) out.ss.textContent = sigS.toFixed(0) + " MPa";
      if (out.share) out.share.textContent = share.toFixed(1) + " %";
      if (out.tot) out.tot.textContent = m.toFixed(1);

      // scale core radius with steel ratio (true area proportion, with a small minimum for visibility)
      const r = Math.max(0.12, 1.25 * Math.sqrt(st.ratio / 100));
      core.scale.x = r / 0.42;
      core.scale.z = r / 0.42;

      // color steel by stress ratio
      coreMat.color.set(0xd79a52).lerp(new THREE.Color(0xc0553f), Math.min(1, sigS / 500));
    }

    const pEl = viz.querySelector('[data-in="P"]');
    if (pEl) {
      pEl.max = 5000;
      pEl.addEventListener("input", () => { st.P = parseFloat(pEl.value); apply(); });
    }
    const rEl = viz.querySelector('[data-in="ratio"]');
    if (rEl) rEl.addEventListener("input", () => { st.ratio = parseFloat(rEl.value); apply(); });

    let raf, live = true;
    (function loop() {
      if (!live) return;
      controls.update();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    })();

    apply();

    return {
      destroy() {
        live = false;
        cancelAnimationFrame(raf);
        ro.disconnect();
        controls.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }

  /* ============================================================
     3. THERMAL BAR — free vs restrained expansion
     ============================================================ */
  function thermalBar(container) {
    const base = baseScene(container);
    if (!base) return { destroy() {} };
    const { viz, scene, camera, renderer, controls, ro } = base;
    camera.position.set(6.0, 4.0, 7.2);
    controls.target.set(1.9, 0.1, 0);

    const L_DISPLAY = 4;
    const A_MM2 = 600;           // assumed bar area for force readout
    const L_MM = 4000;           // assumed bar length for free expansion
    const EXAG = 300;

    let mat = MATERIALS.steel;
    const st = {
      dT: 40,
      mode: "fixed",
      playing: false,
      phase: 0,
      appliedT: 40,
      displayVis: 0,
      destroyed: false
    };

    /* left wall */
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x1b3a48, roughness: 0.85, metalness: 0.15 });
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 2.4), wallMat);
    leftWall.position.set(-0.12, 0.15, 0);
    scene.add(leftWall);
    scene.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(leftWall.geometry),
      new THREE.LineBasicMaterial({ color: 0x3d6d80, transparent: true, opacity: 0.8 })
    ).translateX(-0.12).translateY(0.15));

    /* right wall (movable) */
    const rightGroup = new THREE.Group();
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 2.4), wallMat);
    rightGroup.add(rightWall);
    const rightEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(rightWall.geometry),
      new THREE.LineBasicMaterial({ color: 0x3d6d80, transparent: true, opacity: 0.8 })
    );
    rightGroup.add(rightEdges);
    scene.add(rightGroup);

    /* bar group */
    const barGroup = new THREE.Group();
    scene.add(barGroup);
    const barGeo = new THREE.BoxGeometry(L_DISPLAY, 0.72, 0.72);
    barGeo.translate(L_DISPLAY / 2, 0, 0);
    const barMat = new THREE.MeshStandardMaterial({
      color: 0x8fb2c0, roughness: 0.35, metalness: 0.55,
      emissive: 0x0d2b3a, emissiveIntensity: 0.5
    });
    const bar = new THREE.Mesh(barGeo, barMat);
    bar.position.y = 0.15;
    barGroup.add(bar);
    const barEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(barGeo),
      new THREE.LineBasicMaterial({ color: 0xcfe6ee, transparent: true, opacity: 0.5 })
    );
    barGroup.add(barEdges);

    /* ghost of original length */
    const ghost = new THREE.LineSegments(
      new THREE.EdgesGeometry(barGeo),
      new THREE.LineBasicMaterial({ color: 0xe8b071, transparent: true, opacity: 0.25, depthWrite: false })
    );
    ghost.position.y = 0.15;
    scene.add(ghost);

    /* force arrows at the walls */
    const leftArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(-0.25, 0.15, 0), 0.7, 0x0f4c66, 0.2, 0.12);
    const rightArrow = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(L_DISPLAY + 0.25, 0.15, 0), 0.7, 0x0f4c66, 0.2, 0.12);
    scene.add(leftArrow, rightArrow);

    const q = sel => viz.querySelector(sel);
    const out = {
      dT: q('[data-out="dT"]'), alpha: q('[data-out="alpha"]'),
      delta: q('[data-out="delta"]'), stress: q('[data-out="stress"]'),
      force: q('[data-out="force"]'), mat: q('[data-out="mat"]'),
      mode: q('[data-out="mode"]')
    };

    function compute(T) {
      const alpha = mat.alpha;
      const freeStrain = alpha * T;            // dimensionless
      const freeDelta = freeStrain * L_MM;      // mm
      const restrained = st.mode === "fixed";
      const stress = restrained ? -(mat.E / 1e6) * freeStrain : 0; // MPa; heating -> compression (negative)
      const force = stress * A_MM2 / 1000;      // kN (signed)
      return { alpha, freeStrain, freeDelta, stress, force, restrained };
    }

    function stressColour(MPa) {
      const c = new THREE.Color();
      const mag = Math.min(1, Math.abs(MPa) / 130);
      if (MPa < -0.5) c.set(0x4f9fbd).lerp(new THREE.Color(0xc0553f), mag);      // compression: blue → red
      else if (MPa > 0.5) c.set(0x4f9fbd).lerp(new THREE.Color(0x3f8f5f), mag);  // tension: blue → green
      else c.set(0x8fb2c0);
      return c;
    }

    function apply() {
      const r = compute(st.appliedT);
      const c = stressColour(r.stress);
      barMat.color.copy(c);
      barMat.emissive.copy(c).multiplyScalar(0.12);

      if (out.dT) out.dT.textContent = (st.appliedT >= 0 ? "+" : "") + st.appliedT.toFixed(0) + " °C";
      if (out.alpha) out.alpha.textContent = (r.alpha * 1e6).toFixed(0) + " με/°C";
      if (out.delta) out.delta.textContent = r.freeDelta.toFixed(2) + " mm";
      if (out.stress) out.stress.textContent = Math.abs(r.stress).toFixed(0) + " MPa";
      if (out.force) out.force.textContent = Math.abs(r.force).toFixed(1) + " kN";
      if (out.mat) out.mat.textContent = mat.name;
      if (out.mode) {
        if (r.restrained) {
          const sense = r.stress < 0 ? "compression" : r.stress > 0 ? "tension" : "no stress";
          out.mode.innerHTML = "fully restrained · <b>" + sense + "</b>";
        } else {
          out.mode.innerHTML = "free to expand · <b>zero stress</b>";
        }
      }

      /* target visual expansion: free mode shows actual expansion; fixed mode stays at original length */
      const target = r.restrained ? 0 : Math.max(-0.16, Math.min(0.2, r.freeStrain * EXAG));
      st.targetVis = target;

      leftArrow.visible = r.restrained && Math.abs(r.stress) > 0.5;
      rightArrow.visible = r.restrained && Math.abs(r.stress) > 0.5;
    }

    /* sliders */
    const dEl = viz.querySelector('[data-in="dT"]');
    if (dEl) dEl.addEventListener("input", () => {
      st.dT = parseFloat(dEl.value);
      st.playing = false;
      syncPlay();
      st.appliedT = st.dT;
      apply();
    });

    /* mode */
    viz.querySelectorAll("[data-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        st.mode = btn.dataset.mode;
        viz.querySelectorAll("[data-mode]").forEach(b => b.classList.toggle("on", b === btn));
        st.playing = false;
        syncPlay();
        st.appliedT = st.dT;
        apply();
      });
    });

    /* material */
    const matBtns = viz.querySelectorAll("[data-mat]");
    matBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        mat = MATERIALS[btn.dataset.mat] || MATERIALS.steel;
        matBtns.forEach(b => b.classList.toggle("on", b === btn));
        apply();
      });
    });

    const playBtn = viz.querySelector('[data-act="play"]');
    function syncPlay() {
      if (!playBtn) return;
      playBtn.innerHTML = st.playing ? "❚❚ Pause" : "▶ Animate heating";
      playBtn.classList.toggle("on", st.playing);
    }
    if (playBtn) playBtn.addEventListener("click", () => {
      st.playing = !st.playing;
      if (st.playing) st.phase = 0;
      else { st.appliedT = st.dT; apply(); }
      syncPlay();
    });
    syncPlay();

    let raf, last = performance.now();
    function loop(now) {
      if (st.destroyed) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (st.playing) {
        st.phase += dt * 0.9;
        st.appliedT = st.dT * (0.5 - 0.5 * Math.cos(st.phase));
        apply();
      }
      const target = st.targetVis || 0;
      st.displayVis += (target - st.displayVis) * Math.min(1, dt * 7);

      const scaleX = 1 + st.displayVis;
      bar.scale.x = scaleX;
      barEdges.scale.x = scaleX;
      rightGroup.position.x = L_DISPLAY * scaleX + 0.1;
      rightArrow.position.x = L_DISPLAY * scaleX + 0.35;

      controls.update();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    }

    apply();
    st.targetVis = st.mode === "fixed" ? 0 : Math.max(-0.16, Math.min(0.2, compute(st.appliedT).freeStrain * EXAG));
    raf = requestAnimationFrame(loop);

    return {
      destroy() {
        st.destroyed = true;
        cancelAnimationFrame(raf);
        ro.disconnect();
        controls.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }

  /* ============================================================
     4. BEAM DIAGRAMS — live SFD and BMD for a simply supported beam
     ============================================================ */
  function beamDiagrams(container) {
    const base = baseScene(container);
    if (!base) return { destroy() {} };
    const { viz, scene, camera, renderer, controls, ro } = base;
    camera.position.set(6.6, 3.9, 9.2);
    controls.target.set(0, -0.3, 0);
    controls.minDistance = 6;
    controls.maxDistance = 24;
    if (scene.fog) { scene.fog.near = 20; scene.fog.far = 48; }

    const grid = scene.children.find(o => o.isGridHelper);
    if (grid) grid.position.y = -3.4;

    const L = 8;
    const HALF = L / 2;
    const BEAM_Y = 1.0;
    const BASE_Y = -0.25;
    const H = 1.35;
    const Z_SFD = 2.0;
    const Z_BMD = -2.0;

    const st = { type: "point", P: 60, a: 3, playing: false, phase: 0, destroyed: false };

    /* beam */
    const beamMat = new THREE.MeshStandardMaterial({
      color: 0x9fb7c2, roughness: 0.38, metalness: 0.5,
      emissive: 0x123040, emissiveIntensity: 0.35
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(L, 0.42, 0.46), beamMat);
    beam.position.set(0, BEAM_Y, 0);
    scene.add(beam);
    const beamEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(beam.geometry),
      new THREE.LineBasicMaterial({ color: 0xd6e8ee, transparent: true, opacity: 0.4 })
    );
    beamEdges.position.copy(beam.position);
    scene.add(beamEdges);

    /* supports */
    const supMat = new THREE.MeshStandardMaterial({ color: 0xd9a45e, roughness: 0.5, metalness: 0.35 });
    const pin = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.72, 4), supMat);
    pin.position.set(-HALF, BEAM_Y - 0.57, 0);
    pin.rotation.y = Math.PI / 4;
    scene.add(pin);
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.5, 16), supMat);
    roller.rotation.z = Math.PI / 2;
    roller.position.set(HALF, BEAM_Y - 0.35, 0);
    scene.add(roller);
    const rollerStem = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.52, 0.3), supMat);
    rollerStem.position.set(HALF, BEAM_Y - 0.74, 0);
    scene.add(rollerStem);
    const padGeo = new THREE.BoxGeometry(0.9, 0.12, 0.9);
    const padL = new THREE.Mesh(padGeo, supMat); padL.position.set(-HALF, BEAM_Y - 0.98, 0); scene.add(padL);
    const padR = new THREE.Mesh(padGeo, supMat); padR.position.set(HALF, BEAM_Y - 0.98, 0); scene.add(padR);

    /* point load arrow */
    const arrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, -1, 0),
      new THREE.Vector3(0, BEAM_Y + 2.15, 0),
      1.9, 0xe8b071, 0.26, 0.15
    );
    scene.add(arrow);

    /* UDL group */
    const udlGroup = new THREE.Group();
    const udlBar = new THREE.Mesh(
      new THREE.BoxGeometry(L, 0.06, 0.06),
      new THREE.MeshBasicMaterial({ color: 0x8fd0e0 })
    );
    udlBar.position.set(0, BEAM_Y + 2.05, 0);
    udlGroup.add(udlBar);
    const N_ARROWS = 9;
    for (let i = 0; i < N_ARROWS; i++) {
      const x = -HALF + L * i / (N_ARROWS - 1);
      const ar = new THREE.ArrowHelper(
        new THREE.Vector3(0, -1, 0),
        new THREE.Vector3(x, BEAM_Y + 2.0, 0),
        1.7, 0x8fd0e0, 0.18, 0.11
      );
      udlGroup.add(ar);
    }
    udlGroup.visible = false;
    scene.add(udlGroup);

    /* diagram baselines */
    function addBaseline(z, color, opacity) {
      const g = new THREE.Group();
      g.position.z = z;
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-HALF, BASE_Y, 0),
          new THREE.Vector3(HALF, BASE_Y, 0)
        ]),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity })
      );
      g.add(line);
      scene.add(g);
      return g;
    }
    const sfdGroup = addBaseline(Z_SFD, 0x7ec8c0, 0.75);
    const bmdGroup = addBaseline(Z_BMD, 0xe8b071, 0.75);

    const NCURVE = 120;
    const NHATCH = 40;

    function makePlot(group, color) {
      const curvePos = new Float32Array((NCURVE + 1) * 3);
      const curveGeo = new THREE.BufferGeometry();
      curveGeo.setAttribute("position", new THREE.BufferAttribute(curvePos, 3));
      const curve = new THREE.Line(curveGeo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95 }));
      group.add(curve);

      const hatchPos = new Float32Array((NHATCH + 1) * 6);
      const hatchGeo = new THREE.BufferGeometry();
      hatchGeo.setAttribute("position", new THREE.BufferAttribute(hatchPos, 3));
      const hatch = new THREE.LineSegments(hatchGeo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.2 }));
      group.add(hatch);

      return { curvePos, curveGeo, hatchPos, hatchGeo };
    }
    const sfdPlot = makePlot(sfdGroup, 0x7ec8c0);
    const bmdPlot = makePlot(bmdGroup, 0xe8b071);

    /* markers */
    const sMark = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), new THREE.MeshBasicMaterial({ color: 0xd8fbf6 }));
    sMark.position.z = Z_SFD;
    scene.add(sMark);
    const mMark = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffe0b0 }));
    mMark.position.z = Z_BMD;
    scene.add(mMark);

    /* readouts */
    const q = sel => viz.querySelector(sel);
    const out = {
      load: q('[data-out="load"]'), a: q('[data-out="a"]'),
      ra: q('[data-out="ra"]'), rb: q('[data-out="rb"]'),
      vmax: q('[data-out="vmax"]'), mmax: q('[data-out="mmax"]')
    };

    function reactions() {
      if (st.type === "point") {
        const b = L - st.a;
        return { RA: st.P * b / L, RB: st.P * st.a / L };
      }
      return { RA: st.P * L / 2, RB: st.P * L / 2 };
    }
    function V(x) {
      if (st.type === "point") {
        const r = reactions();
        return x < st.a ? r.RA : r.RA - st.P;
      }
      return st.P * (L / 2 - x);
    }
    function M(x) {
      if (st.type === "point") {
        const r = reactions();
        return x < st.a ? r.RA * x : r.RA * x - st.P * (x - st.a);
      }
      return st.P * x * (L - x) / 2;
    }

    function updatePlot(plot, getVal, scale) {
      const { curvePos, curveGeo, hatchPos, hatchGeo } = plot;
      for (let i = 0; i <= NCURVE; i++) {
        const x = -HALF + L * i / NCURVE;
        const y = BASE_Y + getVal(x + HALF) * scale;
        curvePos[i * 3] = x;
        curvePos[i * 3 + 1] = y;
        curvePos[i * 3 + 2] = 0;
      }
      curveGeo.attributes.position.needsUpdate = true;
      curveGeo.computeBoundingSphere();
      for (let i = 0; i <= NHATCH; i++) {
        const x = -HALF + L * i / NHATCH;
        const y = BASE_Y + getVal(x + HALF) * scale;
        const o = i * 6;
        hatchPos[o] = x; hatchPos[o + 1] = BASE_Y; hatchPos[o + 2] = 0;
        hatchPos[o + 3] = x; hatchPos[o + 4] = y; hatchPos[o + 5] = 0;
      }
      hatchGeo.attributes.position.needsUpdate = true;
      hatchGeo.computeBoundingSphere();
    }

    const loadEl = viz.querySelector('[data-in="load"]');
    const posEl = viz.querySelector('[data-in="a"]');
    const playBtn = viz.querySelector('[data-act="play"]');
    const typeBtns = viz.querySelectorAll("[data-loadtype]");

    function syncPlay() {
      if (!playBtn) return;
      playBtn.innerHTML = st.playing ? "❚❚ Pause" : "▶ Animate load";
      playBtn.classList.toggle("on", st.playing);
    }

    function refresh() {
      const r = reactions();
      const Vmax = st.type === "point" ? Math.max(r.RA, r.RB) : st.P * L / 2;
      const Mmax = st.type === "point" ? st.P * st.a * (L - st.a) / L : st.P * L * L / 8;
      const scaleV = Vmax > 0 ? H / Vmax : 0;
      const scaleM = Mmax > 0 ? H / Mmax : 0;

      updatePlot(sfdPlot, V, scaleV);
      updatePlot(bmdPlot, M, scaleM);

      arrow.visible = st.type === "point";
      udlGroup.visible = st.type === "udl";
      arrow.position.x = st.a - HALF;

      let xZero = st.type === "point" ? st.a : L / 2;
      sMark.position.set(xZero - HALF, BASE_Y, Z_SFD);
      const xPeak = st.type === "point" ? st.a : L / 2;
      mMark.position.set(xPeak - HALF, BASE_Y + Mmax * scaleM, Z_BMD);

      if (out.load) out.load.textContent = st.type === "point" ? st.P.toFixed(0) + " kN" : st.P.toFixed(0) + " kN/m";
      if (out.a) out.a.textContent = st.a.toFixed(1) + " m";
      if (out.ra) out.ra.textContent = r.RA.toFixed(1) + " kN";
      if (out.rb) out.rb.textContent = r.RB.toFixed(1) + " kN";
      if (out.vmax) out.vmax.textContent = Vmax.toFixed(1) + " kN";
      if (out.mmax) out.mmax.textContent = Mmax.toFixed(1) + " kN·m";
    }

    if (loadEl) loadEl.addEventListener("input", () => {
      st.P = parseFloat(loadEl.value);
      st.playing = false; syncPlay();
      refresh();
    });
    if (posEl) posEl.addEventListener("input", () => {
      st.a = parseFloat(posEl.value);
      st.playing = false; syncPlay();
      refresh();
    });

    typeBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        st.type = btn.dataset.loadtype;
        typeBtns.forEach(b => b.classList.toggle("on", b === btn));
        st.playing = false; syncPlay();
        if (st.type === "point") {
          if (loadEl) { loadEl.min = 10; loadEl.max = 100; loadEl.value = 60; }
          st.P = 60;
          if (posEl) { posEl.disabled = false; posEl.style.opacity = "1"; }
        } else {
          if (loadEl) { loadEl.min = 2; loadEl.max = 30; loadEl.value = 12; }
          st.P = 12;
          if (posEl) { posEl.disabled = true; posEl.style.opacity = ".4"; }
        }
        refresh();
      });
    });

    if (playBtn) playBtn.addEventListener("click", () => {
      st.playing = !st.playing;
      if (st.playing) st.phase = 0;
      syncPlay();
    });
    syncPlay();

    let raf, last = performance.now();
    function loop(now) {
      if (st.destroyed) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (st.playing) {
        st.phase += dt * 0.75;
        if (st.type === "point") {
          st.a = L / 2 + (L / 2 - 0.6) * Math.sin(st.phase);
          if (posEl) posEl.value = st.a;
        } else {
          st.P = 12 + 9 * Math.sin(st.phase);
          if (loadEl) loadEl.value = st.P;
        }
        refresh();
      }
      controls.update();
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    }
    refresh();
    raf = requestAnimationFrame(loop);

    return {
      destroy() {
        st.destroyed = true;
        cancelAnimationFrame(raf);
        ro.disconnect();
        controls.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }

  const active = [];
  function initAll(root) {
    destroyAll();
    (root || document).querySelectorAll('[data-viz]').forEach(viz => {
      const type = viz.dataset.viz;
      const stage = viz.querySelector(".viz-stage");
      if (!stage) return;
      let inst = null;
      try {
        if (type === "axial-bar") inst = axialBar(stage);
        else if (type === "composite-bar") inst = compositeBar(stage);
        else if (type === "thermal-bar") inst = thermalBar(stage);
        else if (type === "beam-diagrams") inst = beamDiagrams(stage);
      } catch (e) {
        console.warn("Viz failed", type, e);
        const fb = viz.querySelector(".viz-fallback");
        if (fb) fb.style.display = "flex";
      }
      if (inst) active.push(inst);
    });
  }

  function destroyAll() {
    while (active.length) {
      const a = active.pop();
      try { a.destroy(); } catch (e) {}
    }
  }

  return { initAll, destroyAll, MATERIALS };
})();
