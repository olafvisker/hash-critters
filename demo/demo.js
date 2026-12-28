// Demo page: large creature grid (32px by default) driven by the library.
// Imports the built ESM bundle (npm run demo builds first).
import { renderCreature, createAnimator, deriveCreature, creatureSVG, toDataURI, SPACE_KEYS } from "./dist/hash-critters.js";

const state = {
  count: 256,
  size: 32,
  space: "mixed",
  animate: !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  labels: false,
  batch: 1,
  customSeeds: [],
};

const $ = (id) => document.getElementById(id);
const grid = $("grid");
const sizeRange = $("sizeRange");
const sizeLabel = $("sizeLabel");
const statsEl = $("stats");
let animator = null;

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
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.textContent = ""), 2000);
}

function render() {
  const t0 = performance.now();
  animator?.stop();
  grid.innerHTML = "";
  document.documentElement.style.setProperty("--size", `${state.size}px`);
  grid.style.setProperty("--size", `${state.size}px`);

  const fragment = document.createDocumentFragment();
  const creatures = [];
  const seeds = [
    ...state.customSeeds.map((seed) => ({ seed, space: spaceFor(0, true) })),
    ...Array.from({ length: state.count }, (_, i) => ({ seed: seedFor(i), space: spaceFor(i) })),
  ];

  for (const { seed, space } of seeds) {
    const el = renderCreature(seed, { size: state.size, space, onSelect: (s) => copyText(s) });
    creatures.push(el);
    if (state.labels) {
      const tile = document.createElement("div");
      tile.className = "tile with-labels";
      const meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = `${seed} · ${el.dataset.shape} · ${el.dataset.space}`;
      tile.appendChild(el);
      tile.appendChild(meta);
      fragment.appendChild(tile);
    } else {
      const tile = document.createElement("div");
      tile.className = "tile";
      tile.appendChild(el);
      fragment.appendChild(tile);
    }
  }
  grid.appendChild(fragment);

  if (state.animate && creatures.length) {
    animator = createAnimator(creatures);
    animator.start();
  }
  const ms = Math.max(1, Math.round(performance.now() - t0));
  statsEl.textContent = `${seeds.length} creatures · ${state.size}px · batch ${state.batch} · rendered in ${ms} ms`;
  syncControls();
}

function syncControls() {
  sizeRange.value = state.size;
  sizeLabel.textContent = `${state.size}px`;
  $("pauseBtn").textContent = animator?.paused ? "resume" : "pause";
  $("animateToggle").checked = state.animate;
  document.querySelectorAll("[data-size]").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.size) === state.size);
  });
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
document.querySelectorAll("[data-size]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.size = Number(btn.dataset.size);
    render();
  });
});
$("countSelect").addEventListener("change", (e) => { state.count = Number(e.target.value); render(); });
$("spaceSelect").addEventListener("change", (e) => { state.space = e.target.value; render(); });
$("labelsToggle").addEventListener("change", (e) => { state.labels = e.target.checked; render(); });
$("animateToggle").addEventListener("change", (e) => { state.animate = e.target.checked; render(); });
$("pauseBtn").addEventListener("click", () => {
  if (!animator) return;
  if (animator.paused) animator.resume(); else animator.pause();
  syncControls();
});
$("reseedBtn").addEventListener("click", () => { state.batch++; render(); });

function prependCustom() {
  const input = $("customSeed");
  const value = input.value.trim();
  if (!value) return;
  state.customSeeds.unshift(value);
  input.value = "";
  render();
  showToast(`added ${value}`);
}
$("prependBtn").addEventListener("click", prependCustom);
$("customSeed").addEventListener("keydown", (e) => { if (e.key === "Enter") prependCustom(); });
$("copyInstall").addEventListener("click", () => copyText("npm install hash-critters", "install command"));

/* ---- Try a seed ------------------------------------------------------- */
function renderTryPreview() {
  const seed = $("trySeed").value.trim() || "unnamed";
  const preview = $("tryPreview");
  preview.innerHTML = "";
  preview.appendChild(renderCreature(seed, { size: 128 }));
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
  $("trySvg").querySelector("code").textContent = creatureSVG(seed, { size: 128 });
}
$("tryBtn").addEventListener("click", renderTryPreview);
$("trySeed").addEventListener("keydown", (e) => { if (e.key === "Enter") renderTryPreview(); });
$("copySvgBtn").addEventListener("click", () => copyText($("trySvg").querySelector("code").textContent, "SVG"));
$("copyUriBtn").addEventListener("click", () => copyText(toDataURI($("trySeed").value.trim() || "unnamed", { size: 128 }), "data URI"));

/* ---- Hero -------------------------------------------------------------- */
$("heroCreature").appendChild(renderCreature("hash-critters", { size: 40 }));

render();
renderTryPreview();
