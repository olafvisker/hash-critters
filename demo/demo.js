// Demo page: full-viewport creature grid (256 creatures, 32px by default),
// driven by the library. Typing in the seed card updates the grid + preview live.
import { renderCreature, createAnimator, deriveCreature, creatureSVG, toDataURI, SPACE_KEYS } from "../src/index.js";

const COUNT = 256;

const state = {
  size: 32,
  space: "mixed",
  animate: !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  labels: false,
  batch: 1,
  gridSeed: "",
};

const $ = (id) => document.getElementById(id);
const grid = $("grid");
const sizeRange = $("sizeRange");
const sizeLabel = $("sizeLabel");
const statsEl = $("stats");
let animator = null;

const refreshIcons = () => window.lucide?.createIcons();

function seedFor(index) {
  return `agent-${state.batch}-${index.toString(16).padStart(3, "0")}`;
}

function spaceFor(index, custom) {
  if (state.space !== "mixed") return state.space;
  if (custom) return "reference";
  return index % 3 === 0 ? "reference" : SPACE_KEYS[index % SPACE_KEYS.length];
}

function copyText(text, label) {
  const done = () => showToast(`copied ${label ?? text}`);
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else fallbackCopy(text, done);
}
function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  ta.remove();
  done();
}

let toastTimer;
function showToast(msg) {
  const toast = $("toast");
  toast.textContent = msg;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2000);
}

// Tile size follows the pixel size slider; labelled tiles need a wider floor
// so seed/shape/space text never squeezes the grid into one column.
function applyTileVar() {
  if (state.labels) {
    // Wide enough for seed/shape/space text, tall enough for creature + label.
    grid.style.setProperty("--tile", "max(170px, calc(var(--size, 32px) + 28px))");
    grid.style.setProperty("--tile-h", "calc(var(--size, 32px) + 28px)");
  } else {
    grid.style.setProperty("--tile", "calc(var(--size, 32px) + 16px)");
    grid.style.setProperty("--tile-h", "calc(var(--size, 32px) + 16px)");
  }
  grid.classList.toggle("labels", state.labels);
}

function render() {
  const t0 = performance.now();
  animator?.stop();
  grid.innerHTML = "";
  grid.style.setProperty("--size", `${state.size}px`);
  applyTileVar();

  const fragment = document.createDocumentFragment();
  const creatures = [];
  const seeds = [
    ...(state.gridSeed ? [{ seed: state.gridSeed, space: spaceFor(0, true) }] : []),
    ...Array.from({ length: COUNT }, (_, i) => ({ seed: seedFor(i), space: spaceFor(i) })),
  ];

  for (const { seed, space } of seeds) {
    const el = renderCreature(seed, { size: state.size, space });
    el.title = "Click to copy SVG";
    el.addEventListener("click", () => copyText(creatureSVG(seed, { size: state.size, space }), "SVG"));
    creatures.push(el);
    const tile = document.createElement("div");
    tile.className = state.labels ? "tile with-labels" : "tile";
    tile.appendChild(el);
    if (state.labels) {
      const meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = `${seed} · ${el.dataset.shape} · ${el.dataset.space}`;
      tile.appendChild(meta);
    }
    fragment.appendChild(tile);
  }
  grid.appendChild(fragment);

  if (state.animate && creatures.length) {
    animator = createAnimator(creatures);
    animator.start();
  }
  const ms = Math.max(1, Math.round(performance.now() - t0));
  statsEl.textContent = `${seeds.length} creatures · ${state.size}px · batch ${state.batch} · ${ms} ms`;
  syncControls();
}

function syncControls() {
  sizeRange.value = state.size;
  sizeLabel.textContent = `${state.size}px`;
  $("animateToggle").checked = state.animate;
  $("labelsToggle").checked = state.labels;
  $("pauseBtn").innerHTML = animator?.paused
    ? '<i data-lucide="play" aria-hidden="true"></i><span>resume</span>'
    : '<i data-lucide="pause" aria-hidden="true"></i><span>pause</span>';
  refreshIcons();
}

let renderQueued = false;
function scheduleRender() {
  if (renderQueued) return;
  renderQueued = true;
  requestAnimationFrame(() => {
    renderQueued = false;
    render();
  });
}

sizeRange.addEventListener("input", () => {
  state.size = Number(sizeRange.value);
  sizeLabel.textContent = `${state.size}px`;
  scheduleRender();
});
$("spaceSelect").addEventListener("change", (e) => { state.space = e.target.value; render(); });
$("labelsToggle").addEventListener("change", (e) => { state.labels = e.target.checked; render(); });
$("animateToggle").addEventListener("change", (e) => { state.animate = e.target.checked; render(); });
$("pauseBtn").addEventListener("click", () => {
  if (!animator) return;
  if (animator.paused) animator.resume(); else animator.pause();
  syncControls();
});
$("reseedBtn").addEventListener("click", () => { state.batch++; render(); });
$("copyInstall").addEventListener("click", () => copyText("npm install git+https://github.com/olafvisker/hash-critters.git", "install command"));

/* ---- Grid seed: typing puts it first in the grid ----------------------- */
let gridSeedDebounce = null;
$("gridSeed").addEventListener("input", (e) => {
  state.gridSeed = e.target.value.trim();
  clearTimeout(gridSeedDebounce);
  gridSeedDebounce = setTimeout(render, 150);
});

/* ---- Panel seed: typing only updates the preview ----------------------- */
function renderTryPreview(seed) {
  const preview = $("tryPreview");
  preview.innerHTML = "";
  preview.appendChild(renderCreature(seed, { size: 96 }));
  const d = deriveCreature(seed);
  const meta = $("tryMeta");
  meta.innerHTML = "";
  for (const [k, v] of Object.entries({
    seed, shape: d.shapeName, space: d.space, colors: d.colors.join(" → "),
  })) {
    const dt = document.createElement("dt"); dt.textContent = k;
    const dd = document.createElement("dd"); dd.textContent = v;
    meta.append(dt, dd);
  }
}

let seedDebounce = null;
$("seedInput").addEventListener("input", (e) => {
  const value = e.target.value.trim();
  clearTimeout(seedDebounce);
  seedDebounce = setTimeout(() => renderTryPreview(value || "unnamed"), 150);
});
$("copySvgBtn").addEventListener("click", () =>
  copyText(creatureSVG($("seedInput").value.trim() || "unnamed", { size: 96 }), "SVG"));
$("copyUriBtn").addEventListener("click", () =>
  copyText(toDataURI($("seedInput").value.trim() || "unnamed", { size: 96 }), "data URI"));

/* ---- Init --------------------------------------------------------------- */
$("heroCreature").appendChild(renderCreature("hash-critters", { size: 32 }));
refreshIcons();
render();
renderTryPreview($("seedInput").value.trim() || "unnamed");
