"use client";

/**
 * WarpReveal: section headings warp into place the first time they scroll into view.
 *
 * One instance in the root layout handles every `h1.display` / `h2.display` on the site.
 * For each heading below the fold it waits until the heading enters the viewport, then:
 *   1. copies the heading's glyphs, at their exact on-page positions, into a texture,
 *   2. plays a short WebGL warp (flowing noise + chromatic split) that settles to zero,
 *   3. removes the canvas and shows the real heading again.
 * After that the heading is plain, still text: no effects while you're reading it.
 *
 * Headings already on screen at load are left alone (keeps first paint fast), and nothing
 * happens with reduced motion turned on or without WebGL. The real heading stays in the DOM
 * the whole time, so screen readers and search engines are unaffected.
 */

import { useEffect } from "react";

const SELECTOR = "h1.display, h2.display";
const DURATION = 1300; // ms
const WARP_SCALE = 1.7; // noise waves per font-size
const CHROMATIC = 0.35;

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;    // canvas size in px
uniform float uFont;  // font size in canvas px
uniform float uT;     // time (seeded)
uniform float uP;     // eased progress 0..1
uniform float uScale, uChrom;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

void main() {
  vec2 px = vUv * uRes;
  vec2 q = px / uFont * uScale;
  float s = 1.0 - uP;
  float k = s * s;
  vec2 n = vec2(noise(q + vec2(uT, 0.0)), noise(q + vec2(0.0, uT) + 5.2)) - 0.5;
  vec2 offPx = n * uFont * 0.9 * k + vec2(0.0, sin(px.x / uFont * 1.6 + uT * 3.0) * uFont * 0.18 * k);
  vec2 off = offPx / uRes;
  vec2 cs = off * uChrom + vec2(0.04 * uFont * k * uChrom, 0.0) / uRes;

  vec4 cr = texture2D(uTex, vUv + off + cs);
  vec4 cg = texture2D(uTex, vUv + off);
  vec4 cb = texture2D(uTex, vUv + off - cs);
  float fade = smoothstep(0.0, 0.3, uP);
  // Premultiplied colours: each channel from its own offset sample.
  gl_FragColor = vec4(cr.r, cg.g, cb.b, max(max(cr.a, cg.a), cb.a)) * fade;
}`;

let glSupported: boolean | null = null;
function supportsGL() {
  if (glSupported === null) {
    const gl = document.createElement("canvas").getContext("webgl");
    glSupported = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return glSupported;
}

/** Headings that have been revealed (or skipped) already; survives client-side navigation. */
const handled = new WeakSet<Element>();

const hide = (el: HTMLElement) => el.style.setProperty("-webkit-text-fill-color", "transparent");
const show = (el: HTMLElement) => el.style.removeProperty("-webkit-text-fill-color");

/** Draw each character of `el` at its exact on-screen position. */
function paintGlyphs(el: HTMLElement, ctx: CanvasRenderingContext2D, originX: number, originY: number, dpr: number) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    const parent = node.parentElement;
    if (!parent) continue;
    const cs = getComputedStyle(parent);
    const size = parseFloat(cs.fontSize);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${size * dpr}px ${cs.fontFamily}`;
    ctx.fillStyle = cs.color;
    const ascent = ctx.measureText("H").fontBoundingBoxAscent ?? size * dpr * 0.8;
    const raw = node.data;
    const upper = cs.textTransform === "uppercase";
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (/\s/.test(ch)) continue;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const r = range.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      ctx.fillText(upper ? ch.toUpperCase() : ch, (r.left - originX) * dpr, (r.top - originY) * dpr + ascent);
    }
  }
  range.detach?.();
}

function play(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const fontPx = parseFloat(getComputedStyle(el).fontSize) || 32;
  const pad = Math.ceil(fontPx * 0.6);
  const cssW = rect.width + pad * 2;
  const cssH = rect.height + pad * 2;
  // Cap the pixel count so big footer headings stay cheap on phones.
  const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3_000_000 / (cssW * cssH)));
  const w = Math.max(1, Math.round(cssW * dpr));
  const h = Math.max(1, Math.round(cssH * dpr));

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    left: "0",
    top: "0",
    width: `${cssW}px`,
    height: `${cssH}px`,
    pointerEvents: "none",
    zIndex: "40", // under the fixed header (z-50)
  });

  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return show(el);

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  const prog = gl.createProgram()!;
  if (vs && fs) {
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
  }
  if (!vs || !fs || !gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return show(el);
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.viewport(0, 0, w, h);

  // Glyph texture.
  const text = document.createElement("canvas");
  text.width = w;
  text.height = h;
  paintGlyphs(el, text.getContext("2d")!, rect.left - pad, rect.top - pad, dpr);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, text);

  const U = (n: string) => gl.getUniformLocation(prog, n);
  gl.uniform2f(U("uRes"), w, h);
  gl.uniform1f(U("uFont"), fontPx * dpr);
  gl.uniform1f(U("uScale"), WARP_SCALE);
  gl.uniform1f(U("uChrom"), CHROMATIC);
  const uT = U("uT");
  const uP = U("uP");
  const seed = Math.random() * 100;

  document.body.appendChild(canvas);
  const start = performance.now();

  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / DURATION);
    // Follow the heading if the page scrolls mid-animation.
    const r = el.getBoundingClientRect();
    canvas.style.transform = `translate(${r.left - pad}px, ${r.top - pad}px)`;
    if (t >= 1 || !el.isConnected) {
      show(el);
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      return;
    }
    gl.uniform1f(uT, seed + ((now - start) / 1000) * 0.55);
    gl.uniform1f(uP, 1 - Math.pow(1 - t, 3));
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

export function WarpReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !supportsGL()) return;

    const pending = new Set<HTMLElement>(); // hidden, waiting to scroll into view
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          pending.delete(el);
          play(el);
        }
      },
      { threshold: 0.6, rootMargin: "0px 0px -8% 0px" },
    );

    // React marks each element it has hydrated with a "__reactFiber$…" property. Server HTML that
    // is still waiting to hydrate (e.g. a part of the page that streamed in late) has none yet, and
    // changing its style would cause a hydration mismatch, so leave it for a later scan.
    const hydrated = (el: HTMLElement) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));
    let retry = 0;

    const scan = () => {
      for (const el of pending) if (!el.isConnected) {
        pending.delete(el);
        io.unobserve(el);
      }
      let waiting = false;
      for (const el of document.querySelectorAll<HTMLElement>(SELECTOR)) {
        if (handled.has(el)) continue;
        if (!hydrated(el)) {
          waiting = true;
          continue;
        }
        handled.add(el);
        const r = el.getBoundingClientRect();
        if (!r.width || (r.top < window.innerHeight && r.bottom > 0)) continue; // on screen now, or hidden
        hide(el);
        pending.add(el);
        io.observe(el);
      }
      // Hydration doesn't change the DOM, so the MutationObserver won't tell us; check back.
      if (waiting && !retry) retry = window.setTimeout(() => ((retry = 0), schedule()), 400);
    };

    // Only touch headings once the browser is idle, i.e. after React has hydrated them
    // (changing their style earlier causes hydration mismatches). They're below the fold,
    // so the short wait is never visible.
    const idle = (fn: () => void) =>
      "requestIdleCallback" in window ? window.requestIdleCallback(fn, { timeout: 2000 }) : (setTimeout(fn, 300) as unknown as number);
    const cancelIdle = (id: number) =>
      "cancelIdleCallback" in window ? window.cancelIdleCallback(id) : clearTimeout(id);

    let job = 0;
    const schedule = () => {
      if (!job) job = idle(() => ((job = 0), scan()));
    };
    const mo = new MutationObserver(schedule);

    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      schedule();
      mo.observe(document.body, { childList: true, subtree: true });
    });

    return () => {
      cancelled = true;
      if (job) cancelIdle(job);
      clearTimeout(retry);
      io.disconnect();
      mo.disconnect();
      // Never leave a heading invisible; let the next scan pick it up again.
      for (const el of pending) {
        show(el);
        handled.delete(el);
      }
    };
  }, []);

  return null;
}
