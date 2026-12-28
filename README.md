# hash-critters

Deterministic, seed-based creatures. **Same seed, same creature** — in the browser, in Node, at any size.

Zero dependencies. 27 shapes, gradient palettes, and blinking, glancing eyes.

See it live: [click here](https://olafvisker.github.io/hash-critters/) — a large creature grid (32px by default, with a size slider).

Source: [click here](https://github.com/olafvisker/hash-critters).

## Install

Install straight from GitHub:

```sh
npm install git+https://github.com/olafvisker/hash-critters.git
```

## Usage

```js
import { renderCreature, creatureSVG, toDataURI } from "hash-critters";

// Animated DOM creature (default size: 32px)
document.body.append(renderCreature("alice@example.com", { size: 32 }));

// Static SVG string / data URI
document.body.insertAdjacentHTML("beforeend", creatureSVG("alice@example.com", { size: 32 }));
const img = new Image();
img.src = toDataURI("alice@example.com", { size: 32 });
```

Browser (ES module, no bundler): [click here](https://cdn.jsdelivr.net/npm/hash-critters/src/index.js)

```js
import { renderCreature } from "https://cdn.jsdelivr.net/npm/hash-critters/src/index.js";
document.body.append(renderCreature("my-seed", { size: 32 }));
```

## API

| Export | What it does |
|---|---|
| `renderCreature(seed, opts)` | Animated DOM creature (SVG body + blinking/glancing eye). Default 32px. |
| `creatureSVG(seed, opts)` | Static SVG string. Default 32px; pass `size: null` for scalable SVG. |
| `toDataURI(seed, opts)` | `data:image/svg+xml` URI, ready for `<img>`. |
| `deriveCreature(seed, opts)` | Pure descriptor: shape, palette, gradient, path, eye geometry. No DOM. |
| `createAnimator(creatures, opts)` | Blink / glance animation for `renderCreature` output. |
| `hash(seed)` | Deterministic PRNG from any string. |
| `SHAPES` / `PALETTES` / `SPACE_KEYS` | Shape definitions and the reference / ansi palettes. |

### Options

| Option | Values | Notes |
|---|---|---|
| `size` | number (default `32`) | Pixel size for `renderCreature` / `creatureSVG`. |
| `space` | `"reference"` (default), `"ansi1"`–`"ansi6"`, `"#rrggbb"`, `"mixed"` | Non-reference spaces derive a hue-shifted family palette from the mark colour. |
| `palette` | `[c1, c2]` | Force a two-colour gradient. |
| `shape` | one of the shape names below | Force a shape (e.g. `"ghost"`). |
| `jitter` | number (default `0`) | Adds ±jitter to path coordinates. |

## Shapes

27 shapes. Force one with `shape: "<name>"`, or let the seed pick:

- `cup`
- `drop`
- `drop-slim`
- `drop-plump`
- `triangle`
- `bowl`
- `cloud`
- `dome`
- `cloud-flip`
- `cloud3`
- `cloud3-flip`
- `puffy`
- `bean`
- `blob`
- `round`
- `tile`
- `shield`
- `notched`
- `speech`
- `diamond`
- `ghost`
- `hexagon`
- `egg`
- `keyhole`
- `moon`
- `flower`
- `pebble`

## How it works

A seed is hashed (FNV-1a) into a deterministic PRNG. The draw order — shape pick, palette draws, gradient angle, path, eye — is fixed, so a seed always renders the same creature. Shapes are SVG paths in a 100×100 viewBox; the eye is a DOM overlay (animated) or ellipses (static SVG) placed from the same geometry.

## License

MIT
