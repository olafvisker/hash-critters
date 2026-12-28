# hash-critters

Deterministic, seed-based creature generator. **Same seed, same creature** — in the browser, in Node, at any size.

Zero dependencies. ~15 kB minified. 27 shapes, gradient palettes, and blinking, glancing eyes.

**Live demo:** https://olafvisker.github.io/hash-critters/ — a large creature grid (32px by default, size slider included).

## Install

```sh
npm install hash-critters
```

## Usage

```js
import { renderCreature, creatureSVG, toDataURI, deriveCreature, renderGallery } from "hash-critters";

// Animated DOM creature (default size: 32px)
document.body.append(renderCreature("alice@example.com", {
  size: 32,
  onSelect: (seed) => navigator.clipboard.writeText(seed),
}));

// Static SVG string / data URI
document.body.insertAdjacentHTML("beforeend", creatureSVG("alice@example.com", { size: 32 }));
const img = new Image();
img.src = toDataURI("alice@example.com", { size: 32 });

// Pure descriptor (no DOM): shape, palette, gradient, path, eye geometry
const d = deriveCreature("alice@example.com");

// Grid + animator in one call
const gallery = renderGallery(document.querySelector("#grid"), {
  count: 256, size: 32, space: "mixed", animate: true,
});
gallery.reseed(); // new batch of seeds
gallery.setSize(64);
```

### Options

| Option | Values | Notes |
|---|---|---|
| `size` | number (default `32`) | Pixel size for `renderCreature` / `creatureSVG`. Pass `size: null` to `creatureSVG` for scalable SVG. |
| `space` | `"reference"` (default), `"ansi1"`–`"ansi6"`, `"#rrggbb"`, `"mixed"` | Non-reference spaces derive a hue-shifted family palette from the mark colour. |
| `palette` | `[c1, c2]` | Force a two-colour gradient. |
| `shape` | one of `SHAPE_NAMES` | Force a shape (e.g. `"ghost"`). |
| `jitter` | number (default `0`) | Adds ±jitter to path coordinates. |
| `onSelect` | `(seed, element) => void` | Renders a `<button>`; called on click. |

### Browser (no bundler)

```html
<script src="https://cdn.jsdelivr.net/npm/hash-critters/dist/hash-critters.min.js"></script>
<script>
  document.body.append(HashCritters.renderCreature("my-seed", { size: 32 }));
</script>
```

## Development

```sh
npm install
npm test          # node:test, no framework
npm run build     # dist: ESM, CJS, IIFE + types
npm run demo      # build + serve http://localhost:5173/demo/
```

## How it works

A seed is hashed (FNV-1a) into a deterministic PRNG. The draw order — shape pick, palette draws, gradient angle, path, eye — is fixed, so a seed always renders the same creature. Shapes are SVG paths in a 100×100 viewBox; the eye is a DOM overlay (animated) or ellipses (static SVG) placed from the same geometry.

## License

MIT
