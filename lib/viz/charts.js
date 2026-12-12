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

  function initAll(root) {
    destroyAll();
    (root || document).querySelectorAll('[data-chart="stress-strain"]').forEach(el => {
      try {
        const inst = stressStrain(el);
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
