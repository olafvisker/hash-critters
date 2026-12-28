// hash-critters — deterministic, seed-based creature generator.
//
// Zero dependencies. Works in the browser (ES module / IIFE build) and in
// Node (ESM / CJS builds). A creature is a pure function of its seed:
// same seed -> same shape, palette, gradient and eye, everywhere.
//
// The shape paths, palettes and eye behaviour are ported from the original
// "Creature Gallery & Generator" prototype (see ./data.js).

import { PALETTES, SHAPES, SPACE_MARK, SPACE_KEYS, GLANCES, SHAPE_NAMES } from "./data.js";

export { PALETTES, SHAPES, SPACE_MARK, SPACE_KEYS, GLANCES, SHAPE_NAMES };

export const VERSION = "1.0.0";

// ---------------------------------------------------------------------------
// PRNG
// ---------------------------------------------------------------------------

/**
 * Deterministic PRNG seeded by any string (FNV-1a hash + xorshift-style mix).
 * Returns a function producing floats in [0, 1). Successive calls advance
 * the internal counter, so the draw order matters — deriveCreature() keeps
 * the original prototype's draw order on purpose.
 */
export function hash(seed) {
  let h = 2166136261;
  const str = String(seed);
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let n = 0;
  return () => {
    let x = (h + Math.imul(++n, 0x9e3779b9)) | 0;
    x = Math.imul(x ^ (x >>> 16), 0x85ebca6b);
    x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
    return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Colour helpers
// ---------------------------------------------------------------------------

/** Multiply a #rrggbb colour by `factor` (clamped by rounding, as original). */
export function shade(c, f) {
  return (
    "#" +
    [1, 3, 5]
      .map((i) =>
        Math.round(parseInt(c.slice(i, i + 2), 16) * f)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

/** #rrggbb -> [hue 0-360, saturation 0-1, lightness 0-1]. */
export function toHsl(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b),
    l = (max + min) / 2,
    d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

/** [hue, saturation, lightness] -> #rrggbb (lightness clamped 0.25-0.8). */
export function fromHsl(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.min(1, Math.max(0, s));
  l = Math.min(0.8, Math.max(0.25, l));
  const c = (1 - Math.abs(2 * l - 1)) * s,
    x = c * (1 - Math.abs((h / 60) % 2 - 1)),
    m = l - c / 2;
  const [r, g, b] =
    h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0"))
      .join("")
  );
}

/**
 * Two-colour palette derived from a "space" (ansi1-ansi6 or a #rrggbb hex).
 * Returns null for `reference`, null/undefined or unknown spaces, in which
 * case deriveCreature() falls back to PALETTES.
 */
export function familyPalette(space, r1, r2, r3) {
  if (!space || space === "reference") return null;
  const base = space.startsWith("#") ? space : SPACE_MARK[space];
  if (!base || base.length !== 7) return null;
  const [h, s, l] = toHsl(base);
  const h1 = h + (r1 - 0.5) * 30,
    dl = (r2 - 0.5) * 0.14;
  return [fromHsl(h1, s, l + dl + 0.05), fromHsl(h1 + (r3 < 0.5 ? -1 : 1) * 24, s, l + dl - 0.1)];
}

// ---------------------------------------------------------------------------
// Path building
// ---------------------------------------------------------------------------

/**
 * Convert a shape definition into an SVG `d` string.
 *
 * Shape commands use the original prototype's convention: curve endpoints
 * come first, then control points (curve_to(end, ctrl) / cubic_bezier_to(end,
 * ctrl1, ctrl2)) — the reverse of SVG order, so this swaps them back.
 * `jitter` (default 0, as in the original) adds ±jitter to each coordinate.
 */
export function buildSvgPath(shape, rnd, { jitter = 0 } = {}) {
  const turn = (x, y) => {
    for (let r = 0; r < (shape.rot ?? 0); r++) [x, y] = [100 - y, x];
    return [shape.flip ? 100 - x : x, y];
  };
  const j = (v) => (v + (rnd() - 0.5) * 2 * jitter).toFixed(1);
  const parts = [];
  for (const [c, ...n] of shape.cmds) {
    const p = [];
    for (let k = 0; k < n.length; k += 2) {
      const [tx, ty] = turn(n[k], n[k + 1]);
      p.push(j(tx), j(ty));
    }
    if (c === "M") parts.push(`M ${p[0]} ${p[1]}`);
    else if (c === "L") parts.push(`L ${p[0]} ${p[1]}`);
    else if (c === "Q") parts.push(`Q ${p[2]} ${p[3]}, ${p[0]} ${p[1]}`);
    else if (c === "C") parts.push(`C ${p[2]} ${p[3]}, ${p[4]} ${p[5]}, ${p[0]} ${p[1]}`);
    else parts.push("Z");
  }
  return parts.join(" ");
}

// ---------------------------------------------------------------------------
// Derivation (pure)
// ---------------------------------------------------------------------------

/**
 * Derive a creature from a seed. Pure and deterministic.
 *
 * Eye geometry is computed in the 100×100 viewBox coordinate system (the
 * same maths as the original prototype, evaluated at size 100); DOM and SVG
 * renderers scale it to the requested pixel size.
 *
 * @param {string} seed
 * @param {{space?: string, palette?: [string, string], shape?: string, jitter?: number}} [options]
 *   space: "reference" (default) | "ansi1".."ansi6" | "#rrggbb" | "mixed"
 *          (mixed: ~1/3 reference, otherwise a random ansi space).
 *   palette: force [colour1, colour2], skipping the palette draw.
 *   shape: force a shape by name (see SHAPE_NAMES); the pick draw is still
 *          consumed so subsequent draws stay aligned.
 *   jitter: path coordinate jitter (default 0).
 */
export function deriveCreature(seed, options = {}) {
  const { space: rawSpace = "reference", palette, shape: forcedShape, jitter = 0 } = options;
  const rnd = hash(seed);

  // Draw order preserved from the original gallery.
  const picked = SHAPES[Math.floor(rnd() * SHAPES.length)];
  const shape =
    forcedShape != null ? SHAPES.find((s) => s.name === forcedShape) ?? picked : picked;
  const [r1, r2, r3, r4] = [rnd(), rnd(), rnd(), rnd()];

  let space = rawSpace;
  if (space === "mixed") {
    space = rnd() < 1 / 3 ? "reference" : SPACE_KEYS[Math.floor(rnd() * SPACE_KEYS.length)];
  }

  const [c1, c2] =
    palette ??
    familyPalette(space, r1, r2, r3) ??
    (r4 < 0.08 ? PALETTES[PALETTES.length - 1] : PALETTES[Math.floor(r1 * (PALETTES.length - 1))]);

  const angle = rnd() * 60 + 150;
  const path = buildSvgPath(shape, rnd, { jitter });

  // Eye geometry at size 100 (see module header).
  const size = 100;
  const ew = Math.max(7, Math.round(size * 0.52));
  const eh = Math.round(ew * 1.1);
  const oval = rnd() < 0.5;
  const pw = Math.max(2, Math.round(ew * (oval ? 0.36 : 0.5)));
  const ph = Math.max(3, Math.round(oval ? eh * 0.68 : pw));
  const ex = (size * shape.eye[0]) / 100 - ew / 2 + (rnd() - 0.5) * (size * 0.14);
  const ey = (size * shape.eye[1]) / 100 - eh / 2;
  const mx = (ew - pw) / 2;
  const my = (eh - ph) / 2;
  rnd(); // consumed glance period (original)
  rnd(); // consumed former blush draw (original)
  const moonRight = rnd() < 0.6;

  const rad = ((angle - 90) * Math.PI) / 180;
  const gradient = {
    angle,
    x1: 50 - Math.cos(rad) * 50,
    y1: 50 - Math.sin(rad) * 50,
    x2: 50 + Math.cos(rad) * 50,
    y2: 50 + Math.sin(rad) * 50,
  };

  return {
    seed: String(seed),
    shape,
    shapeName: shape.name,
    space,
    colors: [c1, c2],
    gradient,
    path,
    eye: {
      x: ex,
      y: ey,
      width: ew,
      height: eh,
      pupil: { x: mx, y: my, width: pw, height: ph },
      iris: {
        x: moonRight ? 0 : ew * 0.16,
        y: eh * 0.07,
        width: ew * 0.84,
        height: eh * 0.86,
      },
      moonRight,
      oval,
    },
  };
}

// ---------------------------------------------------------------------------
// SVG rendering (static)
// ---------------------------------------------------------------------------

let uidCounter = 0;

/** Render a creature as a standalone SVG string. Default size: 32px. */
export function creatureSVG(seed, options = {}) {
  const { size = 32, id, ...deriveOpts } = options;
  const d = deriveCreature(seed, deriveOpts);
  const gradId = id ?? `hc-${++uidCounter}`;
  const eye = d.eye;
  const eyeCx = eye.x + eye.width / 2;
  const eyeCy = eye.y + eye.height / 2;
  const irisCx = eye.x + eye.iris.x + eye.iris.width / 2;
  const irisCy = eye.y + eye.iris.y + eye.iris.height / 2;
  const pupilCx = eye.x + eye.pupil.x + eye.pupil.width / 2;
  const pupilCy = eye.y + eye.pupil.y + eye.pupil.height / 2;
  const f = (v) => v.toFixed(2);
  const sizeAttrs = size == null ? "" : ` width="${size}" height="${size}"`;
  return `<svg viewBox="0 0 100 100"${sizeAttrs} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="creature ${d.shapeName} (${d.seed})"><defs><linearGradient id="${gradId}" x1="${f(d.gradient.x1)}%" y1="${f(d.gradient.y1)}%" x2="${f(d.gradient.x2)}%" y2="${f(d.gradient.y2)}%"><stop offset="0%" stop-color="${d.colors[0]}"/><stop offset="100%" stop-color="${d.colors[1]}"/></linearGradient></defs><path d="${d.path}" fill="url(#${gradId})"/><ellipse cx="${f(eyeCx)}" cy="${f(eyeCy)}" rx="${f(eye.width / 2)}" ry="${f(eye.height / 2)}" fill="${shade(d.colors[1], 0.42)}"/><ellipse cx="${f(irisCx)}" cy="${f(irisCy)}" rx="${f(eye.iris.width / 2)}" ry="${f(eye.iris.height / 2)}" fill="#0e0e14"/><ellipse cx="${f(pupilCx)}" cy="${f(pupilCy)}" rx="${f(eye.pupil.width / 2)}" ry="${f(eye.pupil.height / 2)}" fill="#fff"/></svg>`;
}

/** Render a creature as an `data:image/svg+xml` URI. Default size: 32px. */
export function toDataURI(seed, options = {}) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(creatureSVG(seed, options))}`;
}

// ---------------------------------------------------------------------------
// DOM rendering (animated eye)
// ---------------------------------------------------------------------------

const BLINK_HEIGHT = 1.5;

function scaleEye(eye, size) {
  const s = size / 100;
  const px = (v) => Math.round(v * s);
  return {
    x: px(eye.x),
    y: px(eye.y),
    width: px(eye.width),
    height: px(eye.height),
    pupil: { x: px(eye.pupil.x), y: px(eye.pupil.y), width: px(eye.pupil.width), height: px(eye.pupil.height) },
    iris: { x: px(eye.iris.x), y: px(eye.iris.y), width: px(eye.iris.width), height: px(eye.iris.height) },
  };
}

/**
 * Render a creature as a DOM element with an animated (blinking/glancing)
 * HTML-overlay eye, like the original prototype. Default size: 32px.
 *
 * Returns an element (a `<button>` when `onSelect` is given, else a `<div>`)
 * with a `.hashCritter` handle for use with createAnimator().
 */
export function renderCreature(seed, options = {}) {
  const { size = 32, id, onSelect, ...deriveOpts } = options;
  if (typeof document === "undefined") throw new Error("renderCreature requires a DOM");
  const d = deriveCreature(seed, deriveOpts);
  const gradId = id ?? `hc-${++uidCounter}`;
  const px = scaleEye(d.eye, size);

  const el = document.createElement(onSelect ? "button" : "div");
  el.type = onSelect ? "button" : undefined;
  el.className = "hash-critter";
  el.dataset.seed = d.seed;
  el.dataset.shape = d.shapeName;
  el.dataset.space = d.space;
  el.style.cssText = `position:relative;width:${size}px;height:${size}px;padding:0;border:0;background:none;`;
  if (onSelect) {
    el.title = `Click to copy: ${d.seed}`;
    el.addEventListener("click", () => onSelect(d.seed, el));
  }

  el.innerHTML = `<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="display:block;overflow:visible" aria-hidden="true"><defs><linearGradient id="${gradId}" x1="${d.gradient.x1.toFixed(1)}%" y1="${d.gradient.y1.toFixed(1)}%" x2="${d.gradient.x2.toFixed(1)}%" y2="${d.gradient.y2.toFixed(1)}%"><stop offset="0%" stop-color="${d.colors[0]}"/><stop offset="100%" stop-color="${d.colors[1]}"/></linearGradient></defs><path d="${d.path}" fill="url(#${gradId})"/></svg>`;

  const eyeEl = document.createElement("div");
  eyeEl.className = "hc-eye";
  eyeEl.setAttribute("aria-hidden", "true");
  eyeEl.style.cssText = `position:absolute;pointer-events:none;overflow:hidden;border-radius:9999px;left:${px.x}px;top:${px.y}px;width:${px.width}px;height:${px.height}px;background:${shade(d.colors[1], 0.42)};transition:top 70ms ease-in,height 70ms ease-in;`;

  const irisEl = document.createElement("div");
  irisEl.className = "hc-iris";
  irisEl.style.cssText = `position:absolute;border-radius:9999px;background:#0e0e14;width:${px.iris.width}px;height:${px.iris.height}px;top:${px.iris.y}px;left:${px.iris.x}px;`;
  eyeEl.appendChild(irisEl);

  const pupilEl = document.createElement("div");
  pupilEl.className = "hc-pupil";
  pupilEl.style.cssText = `position:absolute;border-radius:9999px;background:#fff;width:${px.pupil.width}px;height:${px.pupil.height}px;left:${px.pupil.x}px;top:${px.pupil.y}px;transition:left 180ms ease-out,top 180ms ease-out;`;
  eyeEl.appendChild(pupilEl);
  el.appendChild(eyeEl);

  const handle = {
    seed: d.seed,
    descriptor: d,
    element: el,
    eyeEl,
    pupilEl,
    eye: px,
    pupil: px.pupil,
    hasGaze: false,
    reset() {
      this.hasGaze = false;
      eyeEl.style.top = `${px.y}px`;
      eyeEl.style.height = `${px.height}px`;
      pupilEl.style.left = `${px.pupil.x}px`;
      pupilEl.style.top = `${px.pupil.y}px`;
    },
  };
  el.hashCritter = handle;
  return el;
}

// ---------------------------------------------------------------------------
// Animation
// ---------------------------------------------------------------------------

function toHandle(item) {
  if (!item) return null;
  return item.hashCritter ?? item;
}

/**
 * Blink + glance animator for creatures rendered with renderCreature().
 * Accepts elements or handles. Returns a controller; start() is called
 * automatically unless `paused: true`.
 */
export function createAnimator(handles, options = {}) {
  const { interval = 1500, paused = false, random = Math.random } = options;
  const list = (Array.isArray(handles) ? handles : [handles]).map(toHandle).filter(Boolean);
  let timer = null;
  let isPaused = paused;

  function tick() {
    const blinking = [];
    for (const c of list) {
      if (random() < 0.2) {
        blinking.push(c);
        c.eyeEl.style.top = `${c.eye.y + (c.eye.height - BLINK_HEIGHT) / 2}px`;
        c.eyeEl.style.height = `${BLINK_HEIGHT}px`;
      }
      if (random() < 0.15) {
        if (c.hasGaze && random() < 0.55) {
          c.hasGaze = false;
          c.pupilEl.style.left = `${c.pupil.x}px`;
          c.pupilEl.style.top = `${c.pupil.y}px`;
        } else {
          const [gx, gy] = GLANCES[Math.floor(random() * GLANCES.length)];
          c.hasGaze = true;
          c.pupilEl.style.left = `${c.pupil.x * (1 + 0.5 * gx)}px`;
          c.pupilEl.style.top = `${c.pupil.y * (1 + 0.5 * gy)}px`;
        }
      }
    }
    if (blinking.length) {
      setTimeout(() => {
        for (const c of blinking) {
          c.eyeEl.style.top = `${c.eye.y}px`;
          c.eyeEl.style.height = `${c.eye.height}px`;
        }
      }, 130);
    }
  }

  function start() {
    stop();
    if (isPaused) return;
    timer = setInterval(() => {
      if (!isPaused && (typeof document === "undefined" || !document.hidden)) tick();
    }, interval);
  }
  function stop() {
    if (timer != null) {
      clearInterval(timer);
      timer = null;
    }
  }
  return {
    start,
    stop,
    tick,
    pause() {
      isPaused = true;
    },
    resume() {
      isPaused = false;
      start();
    },
    get paused() {
      return isPaused;
    },
  };
}

// ---------------------------------------------------------------------------
// Gallery
// ---------------------------------------------------------------------------

/**
 * Render a grid of creatures into `container` and keep an animator running.
 *
 * Seeds are `agent-{batch}-{hex index}` (matching the original prototype).
 * `update({ count, size, space, animate })` re-renders in place.
 */
export function renderGallery(container, options = {}) {
  if (!container) throw new Error("renderGallery requires a container element");
  const state = {
    count: options.count ?? 64,
    size: options.size ?? 32,
    space: options.space ?? "mixed",
    animate: options.animate ?? true,
    labels: options.labels ?? false,
    seedPrefix: options.seedPrefix ?? "agent",
    batch: options.batch ?? 1,
    onSelect: options.onSelect,
    customSeeds: [...(options.customSeeds ?? [])],
  };

  let animator = null;
  let creatures = [];

  function render() {
    if (animator) animator.stop();
    container.innerHTML = "";
    creatures = [];
    const seeds = [
      ...state.customSeeds.map((address) => ({ address, space: state.space === "mixed" ? "reference" : state.space })),
      ...Array.from({ length: state.count }, (_, i) => ({
        address: `${state.seedPrefix}-${state.batch}-${i.toString(16).padStart(3, "0")}`,
        space:
          state.space === "mixed"
            ? i % 3 === 0
              ? "reference"
              : SPACE_KEYS[i % SPACE_KEYS.length]
            : state.space,
      })),
    ];
    const frag = document.createDocumentFragment();
    for (const { address, space } of seeds) {
      const el = renderCreature(address, {
        size: state.size,
        space,
        onSelect: state.onSelect,
      });
      if (state.labels) {
        const meta = document.createElement("div");
        meta.className = "hash-critter-meta";
        meta.textContent = `${address} · ${el.dataset.shape} · ${el.dataset.space}`;
        meta.style.cssText = "font:10px/1.4 ui-monospace,monospace;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%";
        const wrap = document.createElement("div");
        wrap.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0";
        wrap.appendChild(el);
        wrap.appendChild(meta);
        frag.appendChild(wrap);
      } else {
        frag.appendChild(el);
      }
      creatures.push(el);
    }
    container.appendChild(frag);
    if (state.animate && creatures.length) {
      animator = createAnimator(creatures);
      animator.start();
    }
  }

  render();
  return {
    render,
    rerender: render,
    update(patch = {}) {
      Object.assign(state, patch);
      render();
    },
    setSize(size) {
      state.size = size;
      render();
    },
    setCount(count) {
      state.count = count;
      render();
    },
    setSpace(space) {
      state.space = space;
      render();
    },
    reseed() {
      state.batch++;
      render();
    },
    pause() {
      animator?.pause();
    },
    resume() {
      animator?.resume();
    },
    stop() {
      animator?.stop();
    },
    prepend(seed) {
      state.customSeeds.unshift(String(seed));
      render();
    },
    get creatures() {
      return creatures;
    },
    get state() {
      return { ...state };
    },
    destroy() {
      animator?.stop();
      container.innerHTML = "";
      creatures = [];
    },
  };
}
