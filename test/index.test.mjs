import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const { document } = new JSDOM("<!doctype html><body></body>").window;
globalThis.document = document;

const {
  hash, shade, toHsl, fromHsl, familyPalette, buildSvgPath, deriveCreature,
  creatureSVG, toDataURI, renderCreature, createAnimator, renderGallery,
  SHAPES, SHAPE_NAMES, PALETTES, SPACE_KEYS,
} = await import("../src/index.js");

test("hash is deterministic and in [0,1)", () => {
  const a = hash("agent-1-000"), b = hash("agent-1-000");
  for (let i = 0; i < 10; i++) {
    const v = a();
    assert.equal(v, b());
    assert.ok(v >= 0 && v < 1);
  }
  assert.notEqual(hash("x")(), hash("y")());
});

test("deriveCreature is deterministic and covers all shapes", () => {
  assert.deepEqual(deriveCreature("seed-42"), deriveCreature("seed-42"));
  const seen = new Set();
  for (let i = 0; i < 3000; i++) seen.add(deriveCreature(`sweep-${i}`).shapeName);
  assert.equal(seen.size, SHAPES.length, `missing: ${SHAPE_NAMES.filter((n) => !seen.has(n))}`);
});

test("deriveCreature honours space, palette and shape overrides", () => {
  const ref = deriveCreature("same-seed", { space: "reference" });
  const ansi = deriveCreature("same-seed", { space: "ansi6" });
  assert.equal(ref.space, "reference");
  assert.equal(ansi.space, "ansi6");
  assert.ok(PALETTES.some((p) => p[0] === ref.colors[0] && p[1] === ref.colors[1]));
  assert.equal(deriveCreature("x", { palette: ["#111111", "#222222"] }).colors.join(","), "#111111,#222222");
  assert.equal(deriveCreature("x", { shape: "ghost" }).shapeName, "ghost");
  assert.equal(deriveCreature("x", { shape: "nope" }).shapeName, deriveCreature("x").shapeName);
  for (const key of SPACE_KEYS) assert.equal(deriveCreature("k", { space: key }).space, key);
  assert.match(deriveCreature("hex", { space: "#123456" }).space, /^#[0-9a-f]{6}$/i);
});

test("familyPalette returns null for reference and colours for ansi spaces", () => {
  assert.equal(familyPalette("reference", 0.5, 0.5, 0.5), null);
  assert.equal(familyPalette(null, 0.5, 0.5, 0.5), null);
  const [c1, c2] = familyPalette("ansi3", 0.5, 0.5, 0.5);
  assert.match(c1, /^#[0-9a-f]{6}$/); assert.match(c2, /^#[0-9a-f]{6}$/);
  assert.notEqual(c1, c2);
});

test("colour helpers round-trip", () => {
  // fromHsl clamps lightness to 0.25–0.8 (original behaviour), so only
  // in-range colours round-trip exactly.
  for (const hex of ["#4a6bff", "#ff5fc8", "#2fd48a", "#8b7cf6"]) {
    const [h, s, l] = toHsl(hex);
    assert.equal(fromHsl(h, s, l).toLowerCase(), hex);
  }
  assert.equal(shade("#ffffff", 0.5), "#808080");
});

test("buildSvgPath emits valid SVG commands", () => {
  const d = buildSvgPath(SHAPES.find((s) => s.name === "drop"), hash("x"));
  assert.match(d, /^M [\d.]+ [\d.]+/);
  assert.match(d, /\bQ\b.*\bC\b/);
  const flipped = buildSvgPath(SHAPES.find((s) => s.name === "cloud-flip"), hash("x"));
  assert.ok(flipped.startsWith("M "));
});

test("creatureSVG / toDataURI include path, gradient and eye", () => {
  const svg = creatureSVG("agent-1-000", { size: 32 });
  assert.match(svg, /<svg viewBox="0 0 100 100" width="32" height="32"/);
  assert.match(svg, /<path d="M /);
  assert.match(svg, /<linearGradient/);
  assert.match(svg, /<ellipse[^>]*fill="#fff"/); // pupil
  assert.match(toDataURI("agent-1-000"), /^data:image\/svg\+xml;utf8,/);
  assert.match(creatureSVG("x", { size: null }), /<svg viewBox="0 0 100 100" xmlns=/);
});

test("renderCreature builds a 32px element by default with an eye", () => {
  const el = renderCreature("agent-1-000");
  assert.equal(el.style.width, "32px");
  assert.equal(el.dataset.shape, deriveCreature("agent-1-000").shapeName);
  assert.ok(el.querySelector("svg"));
  assert.ok(el.querySelector(".hc-eye .hc-pupil"));
  assert.ok(el.hashCritter);
  const big = renderCreature("agent-1-000", { size: 64, onSelect: () => {} });
  assert.equal(big.tagName, "BUTTON");
  assert.equal(big.style.width, "64px");
});

test("createAnimator ticks without throwing and pauses", () => {
  const el = renderCreature("anim-1");
  const anim = createAnimator(el, { interval: 10, random: () => 0.05 }); // always blink + glance
  assert.equal(anim.paused, false);
  anim.tick();
  anim.pause();
  assert.equal(anim.paused, true);
  anim.resume();
  anim.stop();
});

test("renderGallery renders count creatures and reseed changes them", () => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const gallery = renderGallery(container, { count: 8, size: 32, space: "reference", animate: false });
  assert.equal(gallery.creatures.length, 8);
  const before = gallery.creatures.map((c) => c.dataset.seed).join(",");
  gallery.reseed();
  assert.notEqual(gallery.creatures.map((c) => c.dataset.seed).join(","), before);
  gallery.setSize(64);
  assert.equal(gallery.creatures[0].style.width, "64px");
  gallery.destroy();
  assert.equal(container.childNodes.length, 0);
});
