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

  function initAll(root) {
    destroyAll();
    (root || document).querySelectorAll('[data-chart="stress-strain"], [data-chart="mohr"]').forEach(el => {
      try {
        const inst = el.dataset.chart === "mohr" ? mohr(el) : stressStrain(el);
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
