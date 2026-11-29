// Page field: thin contour lines of a slowly drifting height map, in one ink
// over the paper. The terrain follows the section in view (html[data-field]);
// terrains are blended as height functions so lines flow from one to the next.
(function () {
  "use strict";
  const canvas = document.getElementById("field");
  if (!canvas) return;

  // name: [topo, strata, basin, lattice, ridge, ruled, levels per unit height]
  const REGIMES = {
    topo:    [1, 0, 0, 0, 0, 0, 13],
    strata:  [0, 1, 0, 0, 0, 0, 30],
    basin:   [0, 0, 1, 0, 0, 0, 13],
    lattice: [0, 0, 0, 1, 0, 0, 5],
    ridge:   [0, 0, 0, 0, 1, 0, 20],
    ruled:   [0, 0, 0, 0, 0, 1, 104],
  };
  window.__field = { regimes: Object.keys(REGIMES) };

  // One field unit is 360 CSS px. Everything vertical repeats every PER units,
  // so the scroll offset can wrap and coordinates stay small enough for mediump.
  // That is why y frequencies are multiples of 1/PER and why
  // PER * slope * levels is a whole number for strata (0.5), ridge (0.375), ruled (0.125).
  const UNIT = 360, PER = 8, PARALLAX = 0.25, EASE = 0.35, FRAME = 1000 / 24;

  const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_ppu, u_scroll, u_levels, u_px, u_strength;
uniform vec4 u_drift, u_ptr, u_clear;
uniform vec3 u_wa, u_wb, u_ground, u_ink;

float hash(vec2 i) { return fract(sin(dot(i, vec2(12.99, 78.23))) * 437.59); }
float noise(vec2 p, float per) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  vec2 a = vec2(i.x, mod(i.y, per)), b = vec2(i.x, mod(i.y + 1.0, per));
  return mix(mix(hash(a), hash(a + vec2(1, 0)), u.x), mix(hash(b), hash(b + vec2(1, 0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5, per = 8.0;
  for (int o = 0; o < 3; o++) { v += a * noise(p, per); p = p * 2.0 + vec2(1.7, 9.2); a *= 0.5; per *= 2.0; }
  return v;
}
float well(vec2 p, vec2 c, float r) { vec2 d = p - c; d.y = mod(d.y + 4.0, 8.0) - 4.0; return exp(-dot(d, d) / (r * r)); }

float topo(vec2 p) {
  vec2 q = vec2(fbm(p + u_drift.xy), fbm(p + vec2(5.2, 1.3) - u_drift.xy));
  return fbm(p + 0.7 * q + u_drift.zw) * 1.4;
}
float strata(vec2 p) {
  return 0.5 * p.y + 0.3 * noise(vec2(p.x * 0.4, p.y) + u_drift.xy, 8.0)
       + 0.1 * noise(vec2(p.x * 0.8, p.y * 2.0) + u_drift.zw, 16.0);
}
float basin(vec2 p) {
  return 1.0 - 0.9 * well(p, vec2(-1.7, 1.0) + u_drift.xy, 1.1) - 0.8 * well(p, vec2(1.8, 2.8) - u_drift.zw, 1.2)
       - 0.85 * well(p, vec2(-0.5, 5.6), 1.3) + 0.06 * noise(p * 2.0 + u_drift.zw, 16.0);
}
float lattice(vec2 p) {
  vec2 w = p + 0.06 * vec2(sin(p.y * 1.5708 + u_drift.x * 9.0), sin(p.x * 1.3 + u_drift.y * 9.0));
  return 0.5 + 0.22 * (sin(10.9956 * w.x) + sin(10.9956 * w.y)); // peaks miss a level: no dots
}
// Narrow, tall crests on a gentle slope: each contour reads like a price path.
float ridge(vec2 p) {
  float a = 1.0 - abs(2.0 * noise(vec2(p.x * 2.5, p.y * 0.5) + u_drift.xy, 4.0) - 1.0);
  float b = 1.0 - abs(2.0 * noise(vec2(p.x * 5.0, p.y) + u_drift.zw, 8.0) - 1.0);
  return 0.375 * p.y + 0.22 * a + 0.08 * b;
}
float ruled(vec2 p) { return 0.125 * p.y + 0.002 * sin(p.x * 2.0 + u_drift.x * 20.0); }

void main() {
  vec2 s = vec2(gl_FragCoord.x - 0.5 * u_res.x, u_res.y - gl_FragCoord.y) / u_ppu;
  vec2 p = s + vec2(0.0, u_scroll);
  float h = 0.0;
  if (u_wa.x > 0.001) h += u_wa.x * topo(p);
  if (u_wa.y > 0.001) h += u_wa.y * strata(p);
  if (u_wa.z > 0.001) h += u_wa.z * basin(p);
  if (u_wb.x > 0.001) h += u_wb.x * lattice(p);
  if (u_wb.y > 0.001) h += u_wb.y * ridge(p);
  if (u_wb.z > 0.001) h += u_wb.z * ruled(p);
  vec2 m = s - u_ptr.xy;
  float v = h * u_levels + u_ptr.z * exp(-dot(m, m) / u_ptr.w);
  float d = abs(fract(v + 0.5) - 0.5);
#ifdef DERIV
  float fw = max(fwidth(v), 0.001);
  float a = 1.0 - smoothstep(u_px - 0.5, u_px + 0.5, d / fw);
  a *= 1.0 - smoothstep(0.12, 0.4, fw); // lines under ~3px apart fade instead of clotting
#else
  float a = 1.0 - smoothstep(0.01, 0.025, d);
#endif
  a *= mod(floor(v + 0.5), 5.0) < 0.5 ? 1.0 : 0.59; // index contours, as on survey maps
  float side = max(u_clear.x - gl_FragCoord.x, gl_FragCoord.x - u_clear.y);
  float clear = mix(u_clear.w, 1.0, smoothstep(0.0, u_clear.z, side));
  gl_FragColor = vec4(mix(u_ground, u_ink, a * u_strength * clear), 1.0);
}`;

  const root = document.documentElement;
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 200));

  idle(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let lowPower = !!(navigator.connection && navigator.connection.saveData);
    let gl, U, raf = 0, last = 0, pr = Math.min(devicePixelRatio || 1, 1.5);
    let w = null, scroll = 0, probe = { n: 0, sum: 0 };
    const ptr = { x: 0, y: 0, a: 0, tx: 0, ty: 0, on: false };
    const t0 = performance.now();
    const isStatic = () => still.matches || lowPower;
    const target = () => REGIMES[root.dataset.field] || REGIMES.topo;

    const init = () => {
      gl = canvas.getContext("webgl", { antialias: false, alpha: false });
      if (!gl) return false;
      const deriv = gl.getExtension("OES_standard_derivatives");
      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };
      const vs = compile(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}");
      const fs = compile(gl.FRAGMENT_SHADER, (deriv ? "#extension GL_OES_standard_derivatives : enable\n#define DERIV\n" : "") + FRAG);
      if (!vs || !fs) return false;
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      U = {};
      for (const n of ["res", "ppu", "scroll", "levels", "px", "strength", "drift", "ptr", "clear", "wa", "wb", "ground", "ink"]) {
        U[n] = gl.getUniformLocation(prog, "u_" + n);
      }
      return true;
    };

    // Any CSS colour syntax (hex, rgb, oklch...) resolves through a 1px 2D canvas.
    const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    const rgb = (token, fallback) => {
      const probe = document.createElement("i");
      probe.style.color = `var(${token}, ${fallback})`;
      document.body.appendChild(probe);
      ctx.fillStyle = fallback;
      ctx.fillStyle = getComputedStyle(probe).color;
      probe.remove();
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      return [d[0] / 255, d[1] / 255, d[2] / 255];
    };
    let clearAmt = 0.4;
    const readTheme = () => {
      const css = getComputedStyle(root);
      const num = (n, d) => { const v = parseFloat(css.getPropertyValue(n)); return Number.isFinite(v) ? v : d; };
      gl.uniform3fv(U.ground, rgb("--ground", "#f7f6f2"));
      gl.uniform3fv(U.ink, rgb("--field-ink", "#2b2d29"));
      gl.uniform1f(U.strength, num("--field-strength", 0.16));
      clearAmt = num("--field-clear", 0.4);
    };

    const size = () => {
      const cw = canvas.clientWidth, ch = canvas.clientHeight;
      const bw = Math.max(1, Math.round(cw * pr)), bh = Math.max(1, Math.round(ch * pr));
      if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
      gl.viewport(0, 0, bw, bh);
      gl.uniform2f(U.res, bw, bh);
      gl.uniform1f(U.ppu, UNIT * pr);
      gl.uniform1f(U.px, 0.55 * pr);
      // The text column keeps the lines faint; phones are all column.
      const col = document.querySelector("[data-field-clear]");
      const r = col && col.getBoundingClientRect();
      const whole = !r || r.width > 0.86 * cw;
      gl.uniform4f(U.clear, whole ? -1 : r.left * pr, whole ? bw + 1 : r.right * pr, 96 * pr, clearAmt);
    };

    const draw = (now) => {
      const t0Draw = performance.now();
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const moving = !isStatic();
      const goal = target();
      const k = moving && w ? 1 - Math.exp(-dt / EASE) : 1;
      w = goal.map((g, i) => (w ? w[i] : g) + (g - (w ? w[i] : g)) * k);
      const sGoal = moving ? (scrollY * PARALLAX) / UNIT : 0;
      scroll += (sGoal - scroll) * (moving ? 1 - Math.exp(-dt / 0.15) : 1);
      // Two slow circular drifts: bounded offsets, so time never grows in the shader.
      const t = moving ? (now - t0) / 1000 : 0, a1 = (t / 67) * 6.2832, a2 = (t / 97) * 6.2832 + 1;
      gl.uniform4f(U.drift, 0.14 * Math.cos(a1), 0.14 * Math.sin(a1), 0.1 * Math.cos(a2), 0.1 * Math.sin(a2));
      const pk = 1 - Math.exp(-dt / 0.4);
      ptr.x += (ptr.tx - ptr.x) * pk;
      ptr.y += (ptr.ty - ptr.y) * pk;
      ptr.a += ((moving && ptr.on ? 1 : 0) - ptr.a) * (moving ? pk : 1);
      gl.uniform4f(U.ptr, ptr.x, ptr.y, 2.5 * ptr.a, (180 / UNIT) ** 2);
      gl.uniform1f(U.scroll, ((scroll % PER) + PER) % PER);
      gl.uniform3f(U.wa, w[0], w[1], w[2]);
      gl.uniform3f(U.wb, w[3], w[4], w[5]);
      gl.uniform1f(U.levels, w[6]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (moving && probe) watch(t0Draw);
    };

    // Frame cost watchdog: for 40 frames, wait for the GPU (1px read) to time the
    // real cost; too slow drops to 1x pixels, still too slow goes static.
    const px = new Uint8Array(4);
    const watch = (start) => {
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      probe.sum += performance.now() - start;
      if (++probe.n < 40) return;
      if (probe.sum / 40 <= 28) { probe = null; return; }
      if (pr > 1) { pr = 1; probe = { n: 0, sum: 0 }; size(); return; }
      probe = null;
      goStatic();
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (now - last >= FRAME - 2) draw(now);
    };
    const start = () => {
      if (!raf && !isStatic() && !document.hidden && U) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const redraw = () => { if (U && !gl.isContextLost()) draw(performance.now()); };
    const refresh = () => { if (!U || gl.isContextLost()) return; readTheme(); size(); redraw(); };
    const goStatic = () => { lowPower = true; stop(); redraw(); };

    // Without WebGL the page shows one captured frame of the field instead (styles.css, .no-field).
    const giveUp = () => { root.classList.add("no-field"); canvas.remove(); };
    if (!init()) { giveUp(); return; }
    refresh();
    canvas.classList.add("is-ready");
    start();

    new MutationObserver(() => { if (isStatic()) redraw(); }).observe(root, { attributeFilter: ["data-field"] });
    const ro = new ResizeObserver(() => { if (U) { size(); if (isStatic()) redraw(); } });
    ro.observe(canvas);
    const col = document.querySelector("[data-field-clear]");
    if (col) ro.observe(col);
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", refresh);
    still.addEventListener("change", () => { stop(); w = null; refresh(); start(); });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); stop(); U = null; });
    canvas.addEventListener("webglcontextrestored", () => {
      if (!init()) { giveUp(); return; }
      refresh();
      start();
    });
    if (navigator.getBattery) {
      navigator.getBattery().then((b) => { if (!b.charging && b.level <= 0.2) goStatic(); }, () => {});
    }
    if (fine) {
      addEventListener("pointermove", (e) => {
        ptr.tx = (e.clientX - innerWidth / 2) / UNIT;
        ptr.ty = e.clientY / UNIT;
        if (!ptr.on) { ptr.on = true; if (ptr.a < 0.01) { ptr.x = ptr.tx; ptr.y = ptr.ty; } }
      }, { passive: true });
      document.addEventListener("pointerout", (e) => { if (!e.relatedTarget) ptr.on = false; });
    }
  });
})();
