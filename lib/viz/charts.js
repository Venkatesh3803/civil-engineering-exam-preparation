/* ============================================================
   CANVAS CHARTS
   Interactive engineering stress–strain curve (mild steel)
   ============================================================ */

window.Charts = (function () {
  const instances = [];

  function stressStrain(container) {
    const viz = container.closest(".viz") || container.parentElement;
    const canvas = container.querySelector("canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const readout = container.querySelector("[data-ss-readout]");
    const yieldLabel = viz.querySelector("[data-ss-yield-label]");
    const yieldOut = viz.querySelector("[data-ss-yield-out]");
    const ultOut = viz.querySelector("[data-ss-ult]");
    const slider = viz.querySelector("[data-ss-yield]");
    const buttons = viz.querySelectorAll("[data-ss-region]");

    let sy = 250;                 // yield stress MPa
    let su = 410;                 // ultimate MPa
    let region = "all";
    let hover = null;
    let cssW = 600, cssH = 300, dpr = 1;

    const PAD = { l: 54, r: 18, t: 22, b: 38 };
    const EY = 0.125;             // yield strain %
    const E_BREAK = 0.5;          // axis break at 0.5%
    const E_HARD = 1.5;
    const E_ULT = 18;
    const E_FRAC = 25;

    function xfrac(e) {
      if (e <= E_BREAK) return (e / E_BREAK) * 0.30;
      return 0.30 + ((e - E_BREAK) / (E_FRAC - E_BREAK)) * 0.70;
    }
    function invX(f) {
      if (f <= 0.30) return (f / 0.30) * E_BREAK;
      return E_BREAK + ((f - 0.30) / 0.70) * (E_FRAC - E_BREAK);
    }
    function stressAt(e) {
      if (e <= 0) return 0;
      if (e <= EY) return (e / EY) * sy;
      if (e <= E_HARD) return sy;
      if (e <= E_ULT) {
        const t = (e - E_HARD) / (E_ULT - E_HARD);
        return sy + (su - sy) * (t * t * (3 - 2 * t));
      }
      if (e <= E_FRAC) return su * (1 - 0.13 * (e - E_ULT) / (E_FRAC - E_ULT));
      return 0;
    }

    function plotBox() {
      return {
        x: PAD.l, y: PAD.t,
        w: cssW - PAD.l - PAD.r,
        h: cssH - PAD.t - PAD.b
      };
    }
    function px(e) { const b = plotBox(); return b.x + xfrac(e) * b.w; }
    function py(s) { const b = plotBox(); return b.y + b.h - (s / 500) * b.h; }

    function resize() {
      cssW = container.clientWidth || 600;
      cssH = container.clientHeight || 300;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function dim(a) {
      return region === "all" || region === a;
    }

    function draw() {
      ctx.clearRect(0, 0, cssW, cssH);
      const b = plotBox();

      // grid
      ctx.strokeStyle = "rgba(255,255,255,.055)";
      ctx.lineWidth = 1;
      for (let s = 0; s <= 500; s += 100) {
        const y = py(s);
        ctx.beginPath(); ctx.moveTo(b.x, y); ctx.lineTo(b.x + b.w, y); ctx.stroke();
      }

      // axes
      ctx.strokeStyle = "rgba(180,210,222,.32)";
      ctx.beginPath();
      ctx.moveTo(b.x, b.y); ctx.lineTo(b.x, b.y + b.h); ctx.lineTo(b.x + b.w, b.y + b.h);
      ctx.stroke();

      // y labels
      ctx.fillStyle = "#7e9daa";
      ctx.font = "10px 'JetBrains Mono', monospace";
      ctx.textAlign = "right";
      for (let s = 0; s <= 500; s += 100) {
        ctx.fillText(s, b.x - 8, py(s) + 3);
      }
      // x labels
      ctx.textAlign = "center";
      [[0, "0"], [0.5, "0.5"], [5, "5"], [10, "10"], [15, "15"], [20, "20"], [25, "25"]].forEach(([e, t]) => {
        ctx.fillText(t, px(e), b.y + b.h + 16);
      });
      ctx.fillText("strain ε (%)", b.x + b.w / 2, b.y + b.h + 31);
      ctx.save();
      ctx.translate(14, b.y + b.h / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText("stress σ (MPa)", 0, 0);
      ctx.restore();

      // axis break marks
      const bx = px(E_BREAK);
      ctx.strokeStyle = "rgba(180,210,222,.5)";
      ctx.beginPath();
      ctx.moveTo(bx - 3, b.y + b.h - 5); ctx.lineTo(bx + 3, b.y + b.h + 5);
      ctx.stroke();

      // curve path
      function path() {
        ctx.beginPath();
        ctx.moveTo(px(0), py(0));
        ctx.lineTo(px(EY), py(sy));
        ctx.lineTo(px(E_HARD), py(sy));
        for (let i = 0; i <= 60; i++) {
          const e = E_HARD + (E_ULT - E_HARD) * i / 60;
          ctx.lineTo(px(e), py(stressAt(e)));
        }
        for (let i = 0; i <= 20; i++) {
          const e = E_ULT + (E_FRAC - E_ULT) * i / 20;
          ctx.lineTo(px(e), py(stressAt(e)));
        }
      }

      // area fill
      ctx.save();
      path();
      ctx.lineTo(px(0), py(0));
      ctx.closePath();
      ctx.fillStyle = "rgba(79,159,189,.10)";
      ctx.fill();
      ctx.restore();

      // elastic region emphasis
      if (dim("elastic")) {
        ctx.beginPath();
        ctx.moveTo(px(0), py(0));
        ctx.lineTo(px(EY), py(sy));
        ctx.lineTo(px(EY), py(0));
        ctx.closePath();
        ctx.fillStyle = "rgba(79,159,189,.18)";
        ctx.fill();
      }

      // full curve
      ctx.save();
      ctx.lineWidth = 2.4;
      ctx.lineJoin = "round";
      ctx.strokeStyle = region === "all" ? "#e8b071" : "rgba(232,176,113,.25)";
      path();
      ctx.stroke();
      ctx.restore();

      // highlighted region overlay
      if (region !== "all") {
        const spans = {
          elastic: [0, EY],
          yield: [EY, E_HARD],
          hardening: [E_HARD, E_ULT],
          necking: [E_ULT, E_FRAC]
        };
        const [e1, e2] = spans[region] || [0, 0];
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const e = e1 + (e2 - e1) * i / 40;
          const x = px(e), y = py(stressAt(e));
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.lineTo(px(e2), py(0));
        ctx.lineTo(px(e1), py(0));
        ctx.closePath();
        ctx.fillStyle = "rgba(232,176,113,.16)";
        ctx.fill();

        ctx.save();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#f0c58e";
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const e = e1 + (e2 - e1) * i / 40;
          const x = px(e), y = py(stressAt(e));
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      }

      // markers
      const markers = [
        { e: EY, s: sy, l: "B  yield", below: true },
        { e: E_HARD, s: sy, l: "C  hardening", below: true },
        { e: E_ULT, s: su, l: "D  ultimate", above: true },
        { e: E_FRAC, s: stressAt(E_FRAC), l: "E  fracture", above: true }
      ];
      markers.forEach(m => {
        const x = px(m.e), y = py(m.s);
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "#f3dfc4";
        ctx.fill();
        ctx.font = "9px 'JetBrains Mono', monospace";
        ctx.fillStyle = "#b9d3dd";
        ctx.textAlign = m.e > 20 ? "right" : "left";
        ctx.fillText(m.l, x + (m.e > 20 ? -7 : 7), y + (m.above ? -8 : 14));
      });

      // proportional limit A
      const ax = px(EY * 0.8), ay = py(sy * 0.8);
      ctx.beginPath(); ctx.arc(ax, ay, 2.4, 0, Math.PI * 2); ctx.fillStyle = "#9fc7d5"; ctx.fill();
      ctx.font = "9px 'JetBrains Mono', monospace"; ctx.fillStyle = "#9fc7d5";
      ctx.fillText("A", ax + 5, ay - 4);

      // annotation for current region
      const notes = {
        elastic: ["Elastic: σ = Eε, slope E", "#8fd0e0"],
        yield: ["Yield plateau: strain increases at constant stress", "#f0c58e"],
        hardening: ["Strain hardening: dislocations pile up", "#a8c6e8"],
        necking: ["Necking: engineering stress falls", "#e8a08e"],
        all: ["Hooke's law holds only up to A–B", "#93b4c1"]
      };
      const n = notes[region] || notes.all;
      ctx.font = "10px 'JetBrains Mono', monospace";
      ctx.fillStyle = n[1];
      ctx.textAlign = "left";
      ctx.fillText(n[0], b.x + 8, b.y + 12);

      // hover crosshair
      if (hover != null) {
        const e = hover;
        const s = stressAt(e);
        const x = px(e), y = py(s);
        ctx.strokeStyle = "rgba(255,255,255,.25)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(x, b.y); ctx.lineTo(x, b.y + b.h);
        ctx.moveTo(b.x, y); ctx.lineTo(b.x + b.w, y);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        if (readout) {
          readout.innerHTML = "σ = <b>" + s.toFixed(0) + " MPa</b><br>ε = <b>" + e.toFixed(e < 2 ? 3 : 1) + " %</b>";
        }
      } else if (readout) {
        readout.innerHTML = "sy = <b>" + sy + " MPa</b><br>hover the curve";
      }

      if (yieldLabel) yieldLabel.textContent = sy + " MPa";
      if (yieldOut) yieldOut.textContent = sy + " MPa";
      if (ultOut) ultOut.textContent = su.toFixed(0) + " MPa";
    }

    function updateYield(v) {
      sy = v;
      su = Math.round(sy * 1.64);
      draw();
    }

    if (slider) {
      slider.addEventListener("input", () => {
        updateYield(parseFloat(slider.value));
      });
    }

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        region = btn.dataset.ssRegion;
        buttons.forEach(b => b.classList.toggle("on", b === btn));
        draw();
      });
    });

    canvas.addEventListener("pointermove", ev => {
      const r = canvas.getBoundingClientRect();
      const x = ev.clientX - r.left;
      const b = plotBox();
      const f = (x - b.x) / b.w;
      if (f < 0 || f > 1) { hover = null; draw(); return; }
      // snap to elastic line or curve: use x mapping
      let e = invX(f);
      // if in the elastic zone, snapping is fine; clamp
      hover = Math.max(0, Math.min(E_FRAC, e));
      draw();
    });
    canvas.addEventListener("pointerleave", () => { hover = null; draw(); });

    let ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();
    return { destroy() { ro.disconnect(); } };
  }

  /* ============================================================
     MOHR'S CIRCLE + STRESS ELEMENT (Topic som-04)
     Left: element rotated by θ with σ(θ), τ(θ) arrows.
     Right: Mohr circle (σ horizontal, τ positive upward;
     X = (σx, τxy), Y = (σy, −τxy)); point P(θ) at angle 2θ.
     ============================================================ */
  function mohr(container) {
    const viz = container.closest(".viz") || container.parentElement;
    const canvas = container.querySelector("canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const live = container.querySelector("[data-mohr-live]");
    const sliders = {
      sx: viz.querySelector('[data-mx="sx"]'),
      sy: viz.querySelector('[data-mx="sy"]'),
      txy: viz.querySelector('[data-mx="txy"]'),
      th: viz.querySelector('[data-mx="th"]')
    };
    const out = {
      s1: viz.querySelector('[data-out="s1"]'), s2: viz.querySelector('[data-out="s2"]'),
      tp: viz.querySelector('[data-out="tp"]'), tmax: viz.querySelector('[data-out="tmax"]'),
      st: viz.querySelector('[data-out="st"]'), tt: viz.querySelector('[data-out="tt"]'),
      sxv: viz.querySelector('[data-out="sxv"]'), syv: viz.querySelector('[data-out="syv"]'),
      txyv: viz.querySelector('[data-out="txyv"]'), thv: viz.querySelector('[data-out="thv"]')
    };
    const presets = viz.querySelectorAll("[data-mohr-preset]");

    const st = { sx: 80, sy: 20, txy: 30, th: 30 };
    let cssW = 600, cssH = 340, dpr = 1;

    function solve() {
      const C = (st.sx + st.sy) / 2, A = (st.sx - st.sy) / 2;
      const R = Math.hypot(A, st.txy);
      let tp = 0.5 * Math.atan2(2 * st.txy, st.sx - st.sy) * 180 / Math.PI;
      if (tp > 90) tp -= 180; if (tp <= -90) tp += 180;
      const th = st.th * Math.PI / 180;
      const c2 = Math.cos(2 * th), s2 = Math.sin(2 * th);
      const sTheta = C + A * c2 + st.txy * s2;
      const tTheta = -A * s2 + st.txy * c2;
      return { C, A, R, s1: C + R, s2: C - R, tp, sTheta, tTheta };
    }

    function arrow(x1, y1, x2, y2, color, w) {
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = w || 2;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const a = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 7 * Math.cos(a - 0.42), y2 - 7 * Math.sin(a - 0.42));
      ctx.lineTo(x2 - 7 * Math.cos(a + 0.42), y2 - 7 * Math.sin(a + 0.42));
      ctx.closePath(); ctx.fill();
    }

    function drawElement(r) {
      const cx = cssW * 0.20, cy = cssH * 0.52, half = Math.min(52, cssH * 0.17);
      const th = st.th * Math.PI / 180;
      const vmax = Math.max(Math.abs(r.sTheta), Math.abs(r.tTheta), Math.abs(st.sx), Math.abs(st.sy), Math.abs(st.txy), 1);
      const len = v => 10 + 30 * Math.abs(v) / vmax;
      const NC = "#7ec8c0", SC = "#e8b071";

      ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center";
      ctx.fillStyle = "#7e9daa";
      ctx.fillText("STRESS ELEMENT", cx, 22);

      // reference (original) element, dashed
      ctx.save();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(180,210,222,.35)"; ctx.lineWidth = 1;
      ctx.strokeRect(cx - half, cy - half, half * 2, half * 2);
      ctx.restore();
      ctx.fillStyle = "#5f7f8c";
      ctx.fillText("x", cx + half + 12, cy + 3);
      ctx.fillText("y", cx + 3, cy - half - 12);

      // rotated element + stresses in local frame (x right, y down on canvas)
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate(-th);
      ctx.strokeStyle = "#cfe6ee"; ctx.lineWidth = 1.8;
      ctx.strokeRect(-half, -half, half * 2, half * 2);
      ctx.fillStyle = "rgba(79,159,189,.10)";
      ctx.fillRect(-half, -half, half * 2, half * 2);

      const sT = r.sTheta, tT = r.tTheta, L = len(sT), Ls = len(tT);
      // normal stress on +x' face (right, local +x)
      if (sT >= 0) arrow(half, 0, half + L, 0, NC); else arrow(half - L, 0, half + 4, 0, NC);
      // normal on -x' face
      if (sT >= 0) arrow(-half, 0, -half - L, 0, NC); else arrow(-half + L, 0, -half - 4, 0, NC);
      // normal on +y' face (local top edge, y = -half): math +y is local up
      if (Math.abs(r.sTheta) > 0) { /* σy' uses opposite sign of (sTheta - 2C) — drawn via sY below */ }
      const sY = 2 * r.C - sT;
      if (sY >= 0) arrow(0, -half, 0, -half - len(sY), NC); else arrow(0, -half + len(sY), 0, -half - 4, NC);
      if (sY >= 0) arrow(0, half, 0, half + len(sY), NC); else arrow(0, half - len(sY), 0, half + 4, NC);
      // shear on +x' face: τ' positive acts in +y' (math up = local -y)
      if (tT >= 0) arrow(half + 8, -14, half + 8, -14 - Ls, SC); else arrow(half + 8, -14 + Ls, half + 8, -18, SC);
      // shear on +y' face (top edge): acts in +x' if τ' positive
      if (tT >= 0) arrow(-14, -half - 8, -14 + Ls, -half - 8, SC); else arrow(-14 + Ls, -half - 8, -18, -half - 8, SC);
      ctx.restore();

      // θ arc
      ctx.strokeStyle = "#93b4c1"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, half + 26, -Math.PI / 2, -Math.PI / 2 - th, th > 0); ctx.stroke();
      ctx.fillStyle = "#b9d3dd";
      ctx.fillText("θ", cx + half + 34, cy - 16);
    }

    function drawCircle(r) {
      const x0 = cssW * 0.40, x1 = cssW * 0.97, y0 = cssH * 0.10, y1 = cssH * 0.90;
      const range = Math.max(Math.abs(r.s1), Math.abs(r.s2), r.R, 12) * 1.28;
      const mx = s => (x0 + x1) / 2 + (s / range) * ((x1 - x0) / 2);
      const my = t => (y0 + y1) / 2 - (t / range) * ((y1 - y0) / 2);
      const cxC = (x0 + x1) / 2, cy0 = my(0);
      const rad = r.R / range * ((x1 - x0) / 2);

      ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center";
      ctx.fillStyle = "#7e9daa";
      ctx.fillText("MOHR'S CIRCLE", cxC, 22);

      // gridlines
      ctx.strokeStyle = "rgba(255,255,255,.05)"; ctx.lineWidth = 1;
      for (let g = -2; g <= 2; g++) {
        ctx.beginPath(); ctx.moveTo(mx(g * range / 2), y0); ctx.lineTo(mx(g * range / 2), y1); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x0, my(g * range / 2)); ctx.lineTo(x1, my(g * range / 2)); ctx.stroke();
      }
      // axes
      ctx.strokeStyle = "rgba(180,210,222,.35)";
      ctx.beginPath(); ctx.moveTo(x0, cy0); ctx.lineTo(x1, cy0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(mx(0), y0); ctx.lineTo(mx(0), y1); ctx.stroke();
      ctx.fillStyle = "#7e9daa"; ctx.textAlign = "right";
      ctx.fillText("σ →", x1, cy0 + 16);
      ctx.textAlign = "left";
      ctx.fillText("τ", mx(0) + 6, y0 + 12);

      // circle
      if (rad > 0.5) {
        ctx.strokeStyle = "#e8b071"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(mx(r.C), cy0, rad, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "rgba(232,176,113,.08)";
        ctx.beginPath(); ctx.arc(mx(r.C), cy0, rad, 0, Math.PI * 2); ctx.fill();
      }

      const th = st.th * Math.PI / 180;
      const pts = {
        X: [mx(st.sx), my(st.txy)], Y: [mx(st.sy), my(-st.txy)],
        P: [mx(r.sTheta), my(r.tTheta)],
        S1: [mx(r.s1), cy0], S2: [mx(r.s2), cy0], C: [mx(r.C), cy0]
      };
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = "rgba(180,210,222,.4)"; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(pts.C[0], pts.C[1]); ctx.lineTo(pts.X[0], pts.X[1]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pts.C[0], pts.C[1]); ctx.lineTo(pts.Y[0], pts.Y[1]); ctx.stroke();
      ctx.strokeStyle = "#f0c58e"; ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(pts.C[0], pts.C[1]); ctx.lineTo(pts.P[0], pts.P[1]); ctx.stroke();

      // 2θ arc
      const a0 = Math.atan2(-(pts.X[1] - pts.C[1]), pts.X[0] - pts.C[0]);
      ctx.strokeStyle = "#93b4c1";
      ctx.beginPath(); ctx.arc(pts.C[0], pts.C[1], Math.min(30, rad * 0.45), -a0, -a0 - 2 * th, th > 0); ctx.stroke();

      const dot = (pt, color, sz) => {
        ctx.beginPath(); ctx.arc(pt[0], pt[1], sz || 3.4, 0, Math.PI * 2);
        ctx.fillStyle = color; ctx.fill();
      };
      dot(pts.S1, "#7ec8c0", 4); dot(pts.S2, "#7ec8c0", 4);
      dot(pts.C, "#b9d3dd", 3);
      dot(pts.X, "#cfe6ee"); dot(pts.Y, "#cfe6ee");
      dot(pts.P, "#f0c58e", 4.4);

      ctx.font = "10px 'JetBrains Mono', monospace";
      ctx.fillStyle = "#9fc7d5"; ctx.textAlign = "center";
      ctx.fillText("X", pts.X[0] + 10, pts.X[1] - 8);
      ctx.fillText("Y", pts.Y[0] + 10, pts.Y[1] + 14);
      ctx.fillStyle = "#f0c58e";
      ctx.fillText("P(θ)", pts.P[0] + 16, pts.P[1] - 10);
      ctx.fillStyle = "#7ec8c0";
      ctx.fillText("σ₁", pts.S1[0], pts.S1[1] - 10);
      ctx.fillText("σ₂", pts.S2[0], pts.S2[1] + 18);
      ctx.fillStyle = "#b9d3dd";
      ctx.fillText("C", pts.C[0], pts.C[1] + 18);
    }

    function fmt(v, d) { return v.toFixed(d == null ? 1 : d); }

    function draw() {
      ctx.clearRect(0, 0, cssW, cssH);
      const r = solve();
      drawElement(r);
      drawCircle(r);
      if (live) live.innerHTML = "σ(θ) = <b>" + fmt(r.sTheta) + " MPa</b><br>τ(θ) = <b>" + fmt(r.tTheta) + " MPa</b><br>θ = <b>" + fmt(st.th, 0) + "°</b>";
      if (out.s1) out.s1.textContent = fmt(r.s1) + " MPa";
      if (out.s2) out.s2.textContent = fmt(r.s2) + " MPa";
      if (out.tp) out.tp.textContent = fmt(r.tp) + "°";
      if (out.tmax) out.tmax.textContent = "±" + fmt(r.R) + " MPa";
      if (out.st) out.st.textContent = fmt(r.sTheta) + " MPa";
      if (out.tt) out.tt.textContent = fmt(r.tTheta) + " MPa";
      if (out.sxv) out.sxv.textContent = fmt(st.sx, 0) + " MPa";
      if (out.syv) out.syv.textContent = fmt(st.sy, 0) + " MPa";
      if (out.txyv) out.txyv.textContent = fmt(st.txy, 0) + " MPa";
      if (out.thv) out.thv.textContent = fmt(st.th, 0) + "°";
    }

    function resize() {
      cssW = container.clientWidth || 600;
      cssH = container.clientHeight || 340;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = "100%"; canvas.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    const PRESETS = {
      uniaxial: { sx: 100, sy: 0, txy: 0 },
      shear: { sx: 0, sy: 0, txy: 60 },
      biaxial: { sx: 80, sy: 30, txy: 0 },
      combined: { sx: 60, sy: 0, txy: 40 }
    };
    function syncSliders() {
      if (sliders.sx) sliders.sx.value = st.sx;
      if (sliders.sy) sliders.sy.value = st.sy;
      if (sliders.txy) sliders.txy.value = st.txy;
      if (sliders.th) sliders.th.value = st.th;
    }
    [["sx", sliders.sx], ["sy", sliders.sy], ["txy", sliders.txy], ["th", sliders.th]].forEach(([k, el]) => {
      if (el) el.addEventListener("input", () => { st[k] = parseFloat(el.value); draw(); });
    });
    presets.forEach(btn => {
      btn.addEventListener("click", () => {
        const p = PRESETS[btn.dataset.mohrPreset];
        if (!p) return;
        Object.assign(st, p);
        presets.forEach(b => b.classList.toggle("on", b === btn));
        syncSliders(); draw();
      });
    });
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();
    return { destroy() { ro.disconnect(); } };
  }

  /* ============================================================
     SHEAR STRESS DISTRIBUTION (Topic som-06)
     Left: cross-section with NA and current level y.
     Right: τ(y) = VQ/(Ib) distribution (τ horizontal, depth vertical).
     Sections: rectangle 200x300, circle d=300, I (200x20 flange,
     260x12 web). y measured from the neutral axis (mm).
     ============================================================ */
  function shearDist(container) {
    const viz = container.closest(".viz") || container.parentElement;
    const canvas = container.querySelector("canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const live = container.querySelector("[data-sd-live]");
    const vSlider = viz.querySelector('[data-sd="V"]');
    const ySlider = viz.querySelector('[data-sd="y"]');
    const secBtns = viz.querySelectorAll("[data-sd-sec]");
    const out = {
      tau: viz.querySelector('[data-out="sd-tau"]'), tmax: viz.querySelector('[data-out="sd-tmax"]'),
      tavg: viz.querySelector('[data-out="sd-tavg"]'), q: viz.querySelector('[data-out="sd-q"]'),
      vv: viz.querySelector('[data-out="sd-vv"]'), yv: viz.querySelector('[data-out="sd-yv"]')
    };
    const st = { sec: "rect", V: 120, y: 0 }; // V in kN, y in mm from NA
    let cssW = 600, cssH = 340, dpr = 1;

    function geom() {
      const V = st.V * 1000;
      if (st.sec === "rect") {
        const b = 200, d = 300, A = b * d, I = b * d ** 3 / 12;
        const Q = y => { const h = d / 2 - Math.abs(y); return h <= 0 ? 0 : b * h * (h / 2 + Math.abs(y)); };
        return { A, I, V, width: () => b, Q, tmax: 1.5 * V / A, tavg: V / A };
      }
      if (st.sec === "circle") {
        const R = 150, A = Math.PI * R * R, I = Math.PI * (2 * R) ** 4 / 64;
        const Q = y => { const ay = Math.abs(y); return ay >= R ? 0 : (2 / 3) * Math.pow(R * R - y * y, 1.5); };
        return { A, I, V, width: y => 2 * Math.sqrt(Math.max(0, R * R - y * y)), Q, tmax: (4 / 3) * V / A, tavg: V / A };
      }
      const bf = 200, tf = 20, tw = 12, dw = 260;
      const A = 2 * bf * tf + tw * dw;
      const I = tw * dw ** 3 / 12 + 2 * (bf * tf ** 3 / 12 + bf * tf * (dw / 2 + tf / 2) ** 2);
      const Qf = bf * tf * (dw / 2 + tf / 2);
      const Q = y => {
        const ay = Math.abs(y);
        if (ay >= 150) return 0;
        if (ay > 130) return bf * (150 - ay) * (150 + ay) / 2;
        return Qf + tw * (130 - ay) * (130 + ay) / 2;
      };
      const width = y => Math.abs(y) > 130 ? bf : tw;
      return { A, I, V, width, Q, tmax: V * Q(0) / (I * tw), tavg: V / A };
    }
    const tauAt = (g, y) => { const b = g.width(y); return b > 0 ? g.V * g.Q(y) / (g.I * b) : 0; };

    function sectionPath(cx, cy, s) {
      ctx.beginPath();
      if (st.sec === "rect") {
        ctx.rect(cx - 100 * s, cy - 150 * s, 200 * s, 300 * s);
      } else if (st.sec === "circle") {
        ctx.arc(cx, cy, 150 * s, 0, Math.PI * 2);
      } else {
        const pts = [[-100,150],[100,150],[100,130],[6,130],[6,-130],[100,-130],[100,-150],[-100,-150],[-100,-130],[-6,-130],[-6,130],[-100,130]];
        pts.forEach(([px, py], i) => { const X = cx + px * s, Y = cy - py * s; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
        ctx.closePath();
      }
    }

    function fmt(v, d) { return v.toFixed(d == null ? 2 : d); }

    function draw() {
      ctx.clearRect(0, 0, cssW, cssH);
      const g = geom();
      const tauY = tauAt(g, st.y);
      const qY = g.V * g.Q(st.y) / g.I; // N/mm (V in N, Q in mm3, I in mm4)
      const s = cssH * 0.66 / 300;
      const cxL = cssW * 0.20, cyL = cssH * 0.54;

      ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center";
      ctx.fillStyle = "#7e9daa";
      ctx.fillText("CROSS-SECTION", cxL, 20);
      sectionPath(cxL, cyL, s);
      ctx.fillStyle = "rgba(79,159,189,.10)"; ctx.fill();
      ctx.strokeStyle = "#cfe6ee"; ctx.lineWidth = 1.8; ctx.stroke();
      // NA dashed
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = "#e8b071"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cxL - 130 * s, cyL); ctx.lineTo(cxL + 130 * s, cyL); ctx.stroke(); ctx.restore();
      ctx.fillStyle = "#e8b071"; ctx.textAlign = "left";
      ctx.fillText("NA", cxL + 134 * s, cyL + 3);
      // current level
      const ly = cyL - st.y * s;
      ctx.strokeStyle = "#7ec8c0"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cxL - 118 * s, ly); ctx.lineTo(cxL + 118 * s, ly); ctx.stroke();
      ctx.beginPath(); ctx.arc(cxL, ly, 3.4, 0, Math.PI * 2); ctx.fillStyle = "#7ec8c0"; ctx.fill();
      ctx.fillStyle = "#7ec8c0"; ctx.textAlign = "left";
      ctx.fillText("y = " + fmt(st.y, 0) + " mm", cxL - 118 * s, ly - 8);
      ctx.fillStyle = "#5f7f8c"; ctx.textAlign = "center";
      ctx.fillText("+150 top", cxL, cyL - 165 * s - 4);
      ctx.fillText("-150 bottom", cxL, cyL + 175 * s + 6);

      // distribution panel
      const x0 = cssW * 0.46, x1 = cssW * 0.97, yT = cssH * 0.10, yB = cssH * 0.92;
      const midY = (yT + yB) / 2;
      const tScale = (x1 - x0) / (g.tmax * 1.18 || 1);
      const X = t => x0 + t * tScale;
      const Yp = y => midY - y * ((yB - yT) / 300);
      ctx.fillStyle = "#7e9daa";
      ctx.fillText("SHEAR STRESS DISTRIBUTION τ(y)", (x0 + x1) / 2, 20);
      // zero line + frame
      ctx.strokeStyle = "rgba(180,210,222,.35)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, yT); ctx.lineTo(x0, yB); ctx.stroke();
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = "rgba(232,176,113,.5)";
      ctx.beginPath(); ctx.moveTo(x0, midY); ctx.lineTo(x1, midY); ctx.stroke(); ctx.restore();
      ctx.fillStyle = "#b9d3dd"; ctx.textAlign = "left";
      ctx.fillText("τ = 0 at NA level", x0 + 4, midY - 6);
      ctx.fillText("τ →", x1 - 30, yB + 14);

      // curve
      ctx.beginPath();
      let started = false;
      for (let y = 150; y >= -150; y -= 3) {
        const px = X(tauAt(g, y)), py = Yp(y);
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = "#e8b071"; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.lineTo(x0, Yp(-150)); ctx.lineTo(x0, Yp(150)); ctx.closePath();
      ctx.fillStyle = "rgba(232,176,113,.10)"; ctx.fill();

      // current point
      ctx.beginPath(); ctx.arc(X(tauY), Yp(st.y), 4.4, 0, Math.PI * 2);
      ctx.fillStyle = "#f0c58e"; ctx.fill();
      ctx.strokeStyle = "#10242e"; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = "#f0c58e"; ctx.textAlign = "left";
      ctx.fillText("τ(y)", X(tauY) + 8, Yp(st.y) - 8);
      // tau max label
      ctx.fillStyle = "#9fc7d5";
      ctx.fillText("τmax at NA", X(g.tmax) + 4, midY + 16);

      if (live) live.innerHTML = "τ(y) = <b>" + fmt(tauY) + " MPa</b><br>τmax = <b>" + fmt(g.tmax) + " MPa</b><br>q(y) = <b>" + fmt(qY, 0) + " N/mm</b>";
      if (out.tau) out.tau.textContent = fmt(tauY) + " MPa";
      if (out.tmax) out.tmax.textContent = fmt(g.tmax) + " MPa";
      if (out.tavg) out.tavg.textContent = fmt(g.tavg) + " MPa";
      if (out.q) out.q.textContent = fmt(qY, 0) + " N/mm";
      if (out.vv) out.vv.textContent = fmt(st.V, 0) + " kN";
      if (out.yv) out.yv.textContent = fmt(st.y, 0) + " mm";
    }

    function resize() {
      cssW = container.clientWidth || 600;
      cssH = container.clientHeight || 340;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = "100%"; canvas.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    if (vSlider) vSlider.addEventListener("input", () => { st.V = parseFloat(vSlider.value); draw(); });
    if (ySlider) ySlider.addEventListener("input", () => { st.y = parseFloat(ySlider.value); draw(); });
    secBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        st.sec = btn.dataset.sdSec;
        secBtns.forEach(b => b.classList.toggle("on", b === btn));
        draw();
      });
      if (btn.dataset.sdSec === "rect") btn.classList.add("on");
    });

    let ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();
    return { destroy() { ro.disconnect(); } };
  }

  /* ============================================================
     BENDING STRESS LAB (Topic som-05)
     Left: cross-section + neutral axis. Right: linear stress
     distribution σ = My/I (compression top, tension bottom).
     Sections: rectangle 200x300, circle d=300, I-section.
     All symmetric about mid-depth, so NA is at mid-depth.
     ============================================================ */
  function bending(container) {
    const viz = container.closest(".viz") || container.parentElement;
    const canvas = container.querySelector("canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const live = container.querySelector("[data-bend-live]");
    const mSlider = viz.querySelector('[data-bend="M"]');
    const secBtns = viz.querySelectorAll("[data-bend-sec]");
    const out = {
      I: viz.querySelector('[data-out="bd-I"]'), Z: viz.querySelector('[data-out="bd-Z"]'),
      smax: viz.querySelector('[data-out="bd-smax"]'), mv: viz.querySelector('[data-out="bd-mv"]')
    };
    const st = { sec: "rect", M: 120 }; // M in kN·m
    let cssW = 600, cssH = 340, dpr = 1;

    function geom() {
      let I, A;
      if (st.sec === "rect") { I = 200 * 300 ** 3 / 12; A = 200 * 300; }
      else if (st.sec === "circle") { I = Math.PI * 300 ** 4 / 64; A = Math.PI * 150 * 150; }
      else {
        I = 12 * 260 ** 3 / 12 + 2 * (200 * 20 ** 3 / 12 + 4000 * 140 * 140);
        A = 2 * 200 * 20 + 12 * 260;
      }
      const Z = I / 150;
      return { I, Z, A, smax: st.M * 1e6 / Z }; // MPa
    }

    function sectionPath(cx, cy, s) {
      ctx.beginPath();
      if (st.sec === "rect") ctx.rect(cx - 100 * s, cy - 150 * s, 200 * s, 300 * s);
      else if (st.sec === "circle") ctx.arc(cx, cy, 150 * s, 0, Math.PI * 2);
      else {
        const pts = [[-100,150],[100,150],[100,130],[6,130],[6,-130],[100,-130],[100,-150],[-100,-150],[-100,-130],[-6,-130],[-6,130],[-100,130]];
        pts.forEach(([px, py], i) => { const X = cx + px * s, Y = cy - py * s; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
        ctx.closePath();
      }
    }

    function draw() {
      ctx.clearRect(0, 0, cssW, cssH);
      const g = geom();
      const s = cssH * 0.66 / 300;
      const cxL = cssW * 0.20, cyL = cssH * 0.54;

      ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center";
      ctx.fillStyle = "#7e9daa";
      ctx.fillText("CROSS-SECTION", cxL, 20);
      sectionPath(cxL, cyL, s);
      ctx.fillStyle = "rgba(79,159,189,.10)";
      ctx.fill();
      ctx.strokeStyle = "#cfe6ee"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = "#e8b071"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cxL - 135 * s, cyL); ctx.lineTo(cxL + 135 * s, cyL); ctx.stroke(); ctx.restore();
      ctx.fillStyle = "#e8b071"; ctx.textAlign = "left";
      ctx.fillText("NA", cxL + 140 * s, cyL + 3);
      ctx.fillStyle = "#5f7f8c"; ctx.textAlign = "center";
      ctx.fillText("compression (top)", cxL, cyL - 168 * s - 4);
      ctx.fillText("tension (bottom)", cxL, cyL + 178 * s + 6);

      // stress distribution panel: two triangles about the NA line
      const x0 = cssW * 0.44, x1 = cssW * 0.97, yT = cssH * 0.10, yB = cssH * 0.92;
      const midY = (yT + yB) / 2, zeroX = (x0 + x1) / 2;
      const halfW = (x1 - x0) / 2 * 0.92;
      ctx.fillStyle = "#7e9daa";
      ctx.fillText("BENDING STRESS σ = My/I", (x0 + x1) / 2, 20);
      // compression triangle (top, left of zero)
      ctx.beginPath();
      ctx.moveTo(zeroX, yT); ctx.lineTo(zeroX - halfW, yT); ctx.lineTo(zeroX, midY); ctx.closePath();
      ctx.fillStyle = "rgba(63,143,200,.28)"; ctx.fill();
      ctx.strokeStyle = "#6fb3d0"; ctx.lineWidth = 2; ctx.stroke();
      // tension triangle (bottom, right of zero)
      ctx.beginPath();
      ctx.moveTo(zeroX, midY); ctx.lineTo(zeroX + halfW, yB); ctx.lineTo(zeroX, yB); ctx.closePath();
      ctx.fillStyle = "rgba(232,139,113,.26)"; ctx.fill();
      ctx.strokeStyle = "#e08b71"; ctx.lineWidth = 2; ctx.stroke();
      // zero line
      ctx.strokeStyle = "rgba(232,176,113,.6)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(x0, midY); ctx.lineTo(x1, midY); ctx.stroke();
      ctx.fillStyle = "#b9d3dd"; ctx.textAlign = "left";
      ctx.fillText("σ = 0 at NA", x0 + 4, midY - 8);
      ctx.fillStyle = "#6fb3d0"; ctx.textAlign = "right";
      ctx.fillText("σmax (compression)", zeroX - halfW - 6, yT + 4);
      ctx.fillStyle = "#e8a08e"; ctx.textAlign = "left";
      ctx.fillText("σmax (tension)", zeroX + halfW + 6, yB - 2);
      ctx.fillStyle = "#7e9daa"; ctx.textAlign = "center";
      ctx.fillText("σ increases linearly from the neutral axis to each fibre", (x0 + x1) / 2, yB + 18);

      if (live) live.innerHTML = "σmax = <b>" + g.smax.toFixed(1) + " MPa</b><br>M = <b>" + st.M.toFixed(0) + " kN·m</b>";
      if (out.I) out.I.textContent = (g.I / 1e6).toFixed(1) + " ×10⁶ mm⁴";
      if (out.Z) out.Z.textContent = Math.round(g.Z / 1e3) + " ×10³ mm³";
      if (out.smax) out.smax.textContent = g.smax.toFixed(1) + " MPa";
      if (out.mv) out.mv.textContent = st.M.toFixed(0) + " kN·m";
    }

    function resize() {
      cssW = container.clientWidth || 600;
      cssH = container.clientHeight || 340;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = "100%"; canvas.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    if (mSlider) mSlider.addEventListener("input", () => { st.M = parseFloat(mSlider.value); draw(); });
    secBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        st.sec = btn.dataset.bendSec;
        secBtns.forEach(b => b.classList.toggle("on", b === btn));
        draw();
      });
      if (btn.dataset.bendSec === "rect") btn.classList.add("on");
    });

    let ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();
    return { destroy() { ro.disconnect(); } };
  }

  /* ============================================================
     TORSION LAB (Topic som-07)
     Left: shaft cross-section (solid annulus / hollow tube).
     Right: τ(r) = Tr/J distribution across the vertical diameter
     (material bands only for hollow; dashed extension across bore).
     Steel G = 79 GPa. Sliders: torque T, outer diameter D, length L.
     ============================================================ */
  function torsion(container) {
    const viz = container.closest(".viz") || container.parentElement;
    const canvas = container.querySelector("canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const live = container.querySelector("[data-tor-live]");
    const sliders = {
      T: viz.querySelector('[data-tor="T"]'),
      D: viz.querySelector('[data-tor="D"]'),
      L: viz.querySelector('[data-tor="L"]')
    };
    const secBtns = viz.querySelectorAll("[data-tor-sec]");
    const out = {
      J: viz.querySelector('[data-out="tor-J"]'), tmax: viz.querySelector('[data-out="tor-tmax"]'),
      th: viz.querySelector('[data-out="tor-th"]'),
      tv: viz.querySelector('[data-out="tor-tv"]'), dv: viz.querySelector('[data-out="tor-dv"]'), lv: viz.querySelector('[data-out="tor-lv"]')
    };
    const K = { solid: 0, hollow6: 0.6, hollow8: 0.8 };
    const st = { sec: "solid", T: 3, D: 100, L: 1.5 }; // T kN·m, D mm, L m
    let cssW = 600, cssH = 340, dpr = 1;
    const G = 79000; // MPa

    function geom() {
      const k = K[st.sec], D = st.D, Ri = D * k / 2, Ro = D / 2;
      const J = Math.PI * (D ** 4 - (D * k) ** 4) / 32;
      const T = st.T * 1e6;
      const tmax = T * Ro / J;
      const theta = T * st.L * 1000 / (G * J); // rad
      return { k, D, Ri, Ro, J, T, tmax, theta };
    }

    function draw() {
      ctx.clearRect(0, 0, cssW, cssH);
      const g = geom();
      const cxL = cssW * 0.20, cyL = cssH * 0.54;
      const sMax = Math.min(cssW * 0.16, cssH * 0.30);
      const Rpx = sMax * (g.Ro / 80); // normalised around D=160 -> Ro=80
      const Ripx = Rpx * g.k;
      const scaleMM = Rpx / g.Ro; // px per mm

      ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center";
      ctx.fillStyle = "#7e9daa";
      ctx.fillText("SHAFT SECTION", cxL, 20);
      // outer
      ctx.beginPath(); ctx.arc(cxL, cyL, Rpx, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(79,159,189,.12)"; ctx.fill();
      ctx.strokeStyle = "#cfe6ee"; ctx.lineWidth = 1.8; ctx.stroke();
      // bore
      if (Ripx > 1) {
        ctx.beginPath(); ctx.arc(cxL, cyL, Ripx, 0, Math.PI * 2);
        ctx.fillStyle = "#0a1e29"; ctx.fill();
        ctx.strokeStyle = "#7ec8c0"; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = "#7ec8c0";
        ctx.fillText("bore ⌀" + Math.round(st.D * g.k) + " mm", cxL, cyL + 4);
      }
      // centre + radius arrow
      ctx.strokeStyle = "rgba(232,176,113,.8)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(cxL, cyL); ctx.lineTo(cxL + Rpx * 0.72, cyL - Rpx * 0.72); ctx.stroke();
      ctx.beginPath(); ctx.arc(cxL, cyL, 2.6, 0, Math.PI * 2); ctx.fillStyle = "#e8b071"; ctx.fill();
      ctx.fillStyle = "#e8b071"; ctx.textAlign = "left";
      ctx.fillText("τ ∝ r", cxL + Rpx * 0.76, cyL - Rpx * 0.78);
      ctx.fillStyle = "#5f7f8c"; ctx.textAlign = "center";
      ctx.fillText("outer ⌀" + Math.round(st.D) + " mm", cxL, cyL + Rpx + 16);

      // distribution panel
      const x0 = cssW * 0.44, x1 = cssW * 0.97, yT = cssH * 0.10, yB = cssH * 0.92;
      const midY = (yT + yB) / 2, zeroX = (x0 + x1) / 2;
      const halfW = (x1 - x0) / 2 * 0.92;
      const Y = rMM => midY - rMM * scaleMM * ((yB - yT) / 2) / (Rpx || 1); // r in mm -> px (normalised)
      const Ytop = Y(g.Ro), Ybot = Y(-g.Ro);
      const YinnerTop = Y(g.Ri), YinnerBot = Y(-g.Ri);
      const X = t => zeroX + (g.tmax > 0 ? t / g.tmax : 0) * halfW;
      ctx.fillStyle = "#7e9daa";
      ctx.fillText("τ = Tr/J DISTRIBUTION", (x0 + x1) / 2, 20);
      // zero line
      ctx.strokeStyle = "rgba(180,210,222,.35)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(zeroX, yT); ctx.lineTo(zeroX, yB); ctx.stroke();
      ctx.fillStyle = "#b9d3dd"; ctx.textAlign = "left";
      ctx.fillText("τ = 0 at centre", zeroX + 6, midY - 8);

      // material bands: top band (between Ri and Ro, +tau side)
      function band(yInner, yOuter, sign) {
        ctx.beginPath();
        ctx.moveTo(zeroX, yInner);
        ctx.lineTo(X(sign * g.tmax * g.k), yInner);
        ctx.lineTo(X(sign * g.tmax), yOuter);
        ctx.lineTo(zeroX, yOuter);
        ctx.closePath();
        ctx.fillStyle = sign > 0 ? "rgba(232,139,113,.30)" : "rgba(63,143,200,.30)";
        ctx.fill();
        ctx.strokeStyle = sign > 0 ? "#e08b71" : "#6fb3d0"; ctx.lineWidth = 2; ctx.stroke();
      }
      band(YinnerTop, Ytop, 1);
      band(YinnerBot, Ybot, -1);
      // dashed extension across bore
      if (g.k > 0) {
        ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(180,210,222,.45)"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(X(g.tmax * g.k), YinnerTop); ctx.lineTo(X(g.tmax * g.k), YinnerBot); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X(-g.tmax * g.k), YinnerTop); ctx.lineTo(X(-g.tmax * g.k), YinnerBot); ctx.stroke();
        ctx.restore();
        ctx.fillStyle = "#7ec8c0"; ctx.textAlign = "left";
        ctx.fillText("τi = k·τmax at bore", X(g.tmax * g.k) + 6, midY + 4);
      }
      ctx.fillStyle = "#e8a08e"; ctx.textAlign = "left";
      ctx.fillText("τmax (surface)", X(g.tmax) + 6, Ytop + 4);
      ctx.fillStyle = "#7e9daa"; ctx.textAlign = "center";
      ctx.fillText("τ grows linearly with r; zero only at the centre (solid)", (x0 + x1) / 2, yB + 18);

      if (live) live.innerHTML = "τmax = <b>" + g.tmax.toFixed(1) + " MPa</b><br>θ = <b>" + (g.theta * 180 / Math.PI).toFixed(2) + "°</b><br>T = <b>" + st.T.toFixed(2) + " kN·m</b>";
      if (out.J) out.J.textContent = (g.J / 1e6).toFixed(2) + " ×10⁶ mm⁴";
      if (out.tmax) out.tmax.textContent = g.tmax.toFixed(1) + " MPa";
      if (out.th) out.th.textContent = (g.theta * 180 / Math.PI).toFixed(2) + "°";
      if (out.tv) out.tv.textContent = st.T.toFixed(2) + " kN·m";
      if (out.dv) out.dv.textContent = Math.round(st.D) + " mm";
      if (out.lv) out.lv.textContent = st.L.toFixed(2) + " m";
    }

    function resize() {
      cssW = container.clientWidth || 600;
      cssH = container.clientHeight || 340;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = "100%"; canvas.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    [["T", sliders.T], ["D", sliders.D], ["L", sliders.L]].forEach(([k2, el]) => {
      if (el) el.addEventListener("input", () => { st[k2] = parseFloat(el.value); draw(); });
    });
    secBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        st.sec = btn.dataset.torSec;
        secBtns.forEach(b => b.classList.toggle("on", b === btn));
        draw();
      });
      if (btn.dataset.torSec === "solid") btn.classList.add("on");
    });

    let ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();
    return { destroy() { ro.disconnect(); } };
  }

  /* ============================================================
     SPRING LAB (Topic som-08)
     Side-view compression spring (exaggerated deflection),
     sliders for wire d, mean coil D, active coils n, load P.
     k = Gd^4/(8D^3 n); tau = K * 8PD/(pi d^3), Wahl K. G = 79 GPa.
     ============================================================ */
  function springLab(container) {
    const viz = container.closest(".viz") || container.parentElement;
    const canvas = container.querySelector("canvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const live = container.querySelector("[data-spr-live]");
    const sliders = {
      d: viz.querySelector('[data-spr="d"]'), D: viz.querySelector('[data-spr="D"]'),
      n: viz.querySelector('[data-spr="n"]'), P: viz.querySelector('[data-spr="P"]')
    };
    const out = {
      k: viz.querySelector('[data-out="spr-k"]'), defl: viz.querySelector('[data-out="spr-defl"]'),
      tau: viz.querySelector('[data-out="spr-tau"]'), C: viz.querySelector('[data-out="spr-C"]'),
      dv: viz.querySelector('[data-out="spr-dv"]'), Dv: viz.querySelector('[data-out="spr-Dv"]'),
      nv: viz.querySelector('[data-out="spr-nv"]'), Pv: viz.querySelector('[data-out="spr-Pv"]')
    };
    const st = { d: 8, D: 48, n: 6, P: 1.0 }; // mm, mm, coils, kN

    function draw() {
      ctx.clearRect(0, 0, cssW, cssH);
      const G = 79000, C = st.D / st.d;
      const k = G * st.d ** 4 / (8 * st.D ** 3 * st.n); // N/mm
      const delta = st.P * 1000 / k; // mm
      const Kw = (4 * C - 1) / (4 * C - 4) + 0.615 / C;
      const tau = Kw * 8 * (st.P * 1000) * st.D / (Math.PI * st.d ** 3);

      const cx = cssW * 0.30;
      const amp = Math.min(95, 16 + st.D * 0.62);
      const wirePx = Math.max(2.5, st.d * 0.62);
      const yBot = cssH * 0.86, yTopFree = cssH * 0.16;
      const compPx = Math.min(80, delta * 1.6);
      const yTop = yTopFree + compPx;
      const H = yBot - yTop;

      ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center";
      ctx.fillStyle = "#7e9daa";
      ctx.fillText("COMPRESSION SPRING (deflection exaggerated)", cx, 20);

      // plates
      ctx.strokeStyle = "#cfe6ee"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - amp - 26, yTop - 8); ctx.lineTo(cx + amp + 26, yTop - 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - amp - 26, yBot + 8); ctx.lineTo(cx + amp + 26, yBot + 8); ctx.stroke();
      // ground hatch below bottom plate
      ctx.strokeStyle = "rgba(180,210,222,.4)"; ctx.lineWidth = 1.2;
      for (let hx = cx - amp - 26; hx < cx + amp + 26; hx += 12) {
        ctx.beginPath(); ctx.moveTo(hx, yBot + 14); ctx.lineTo(hx - 7, yBot + 22); ctx.stroke();
      }
      // load arrow
      ctx.strokeStyle = "#e8b071"; ctx.lineWidth = 2.4; ctx.fillStyle = "#e8b071";
      ctx.beginPath(); ctx.moveTo(cx, yTop - 34); ctx.lineTo(cx, yTop - 12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 6, yTop - 20); ctx.lineTo(cx + 6, yTop - 20); ctx.lineTo(cx, yTop - 10); ctx.closePath(); ctx.fill();
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.fillText("P = " + st.P.toFixed(1) + " kN", cx, yTop - 42);

      // coils (sine projection)
      ctx.strokeStyle = "#e8b071"; ctx.lineWidth = wirePx; ctx.lineCap = "round";
      ctx.beginPath();
      const turns = Math.max(2, Math.round(st.n));
      for (let i = 0; i <= 220; i++) {
        const t = i / 220;
        const x = cx + amp * Math.sin(2 * Math.PI * turns * t);
        const y = yTop + H * t;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      // ghost free-length outline
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(180,210,222,.35)"; ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const t = i / 220;
        const x = cx + amp * Math.sin(2 * Math.PI * turns * t);
        const y = yTopFree + (yBot - yTopFree) * t;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.restore();
      ctx.fillStyle = "#5f7f8c";
      ctx.fillText("dashed = free length", cx, yBot + 36);

      // wire cross-section dot + label
      ctx.beginPath(); ctx.arc(cx + amp * 0.55, yTop + H * 0.5, wirePx * 0.9, 0, Math.PI * 2);
      ctx.fillStyle = "#10242e"; ctx.fill(); ctx.strokeStyle = "#f0c58e"; ctx.lineWidth = 1.6; ctx.stroke();

      // right-hand data panel
      const px = cssW * 0.58;
      ctx.textAlign = "left";
      ctx.fillStyle = "#7e9daa"; ctx.font = "10px 'JetBrains Mono', monospace";
      ctx.fillText("SPRING DATA (STEEL, G = 79 GPa)", px, 44);
      const rows = [
        ["wire diameter d", st.d.toFixed(1) + " mm", "#dfeef3"],
        ["mean coil diameter D", Math.round(st.D) + " mm", "#dfeef3"],
        ["active coils n", String(Math.round(st.n)), "#dfeef3"],
        ["spring index C = D/d", C.toFixed(2), "#f0c58e"],
        ["rate k = Gd⁴/(8D³n)", k.toFixed(1) + " N/mm", "#f0c58e"],
        ["deflection δ = P/k", delta.toFixed(1) + " mm", "#f0c58e"],
        ["Wahl factor K", Kw.toFixed(3), "#dfeef3"],
        ["τmax = K·8PD/(πd³)", Math.round(tau) + " MPa", tau > 1200 ? "#e88b71" : "#f0c58e"]
      ];
      rows.forEach(([label, val, col], i) => {
        const yy = 84 + i * 30;
        ctx.fillStyle = "#8fadba"; ctx.fillText(label, px, yy);
        ctx.fillStyle = col; ctx.textAlign = "right";
        ctx.fillText(val, cssW * 0.96, yy);
        ctx.textAlign = "left";
      });
      ctx.fillStyle = "#5f7f8c";
      ctx.fillText("k ∝ d⁴/D³n — wire dia. dominates stiffness", px, 84 + rows.length * 30 + 12);

      if (live) live.innerHTML = "k = <b>" + k.toFixed(1) + " N/mm</b><br>δ = <b>" + delta.toFixed(1) + " mm</b><br>τ = <b>" + Math.round(tau) + " MPa</b>";
      if (out.k) out.k.textContent = k.toFixed(1) + " N/mm";
      if (out.defl) out.defl.textContent = delta.toFixed(1) + " mm";
      if (out.tau) out.tau.textContent = Math.round(tau) + " MPa";
      if (out.C) out.C.textContent = "C = " + C.toFixed(1);
      if (out.dv) out.dv.textContent = st.d.toFixed(1) + " mm";
      if (out.Dv) out.Dv.textContent = Math.round(st.D) + " mm";
      if (out.nv) out.nv.textContent = String(Math.round(st.n));
      if (out.Pv) out.Pv.textContent = st.P.toFixed(1) + " kN";
    }

    let cssW = 600, cssH = 340, dpr = 1;
    function resize() {
      cssW = container.clientWidth || 600;
      cssH = container.clientHeight || 340;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = "100%"; canvas.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }
    [["d", sliders.d], ["D", sliders.D], ["n", sliders.n], ["P", sliders.P]].forEach(([key, el]) => {
      if (el) el.addEventListener("input", () => { st[key] = parseFloat(el.value); draw(); });
    });
    let ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();
    return { destroy() { ro.disconnect(); } };
  }

  function initAll(root) {
    destroyAll();
    (root || document).querySelectorAll('[data-chart="stress-strain"], [data-chart="mohr"], [data-chart="shear-dist"], [data-chart="bending"], [data-chart="torsion"], [data-chart="spring"]').forEach(el => {
      try {
        const kind = el.dataset.chart;
        const inst = kind === "mohr" ? mohr(el) : kind === "shear-dist" ? shearDist(el) : kind === "bending" ? bending(el) : kind === "torsion" ? torsion(el) : kind === "spring" ? springLab(el) : stressStrain(el);
        if (inst) instances.push(inst);
      } catch (e) { console.warn("Chart failed", e); }
    });
  }
  function destroyAll() {
    while (instances.length) {
      const i = instances.pop();
      try { i.destroy(); } catch (e) {}
    }
  }
  return { initAll, destroyAll };
})();
