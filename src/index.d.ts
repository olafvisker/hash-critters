export const VERSION: string;

/** Space key (`reference`, `ansi1`–`ansi6`) or a `#rrggbb` hex colour. */
export type Space = "reference" | "ansi1" | "ansi2" | "ansi3" | "ansi4" | "ansi5" | "ansi6" | "mixed" | (string & {});

export interface ShapeDef {
  name: string;
  eye: [number, number];
  cmds: (string | number)[][];
  flip?: boolean;
  rot?: number;
}

export declare const PALETTES: readonly (readonly [string, string])[];
export declare const SHAPES: readonly ShapeDef[];
export declare const SHAPE_NAMES: readonly string[];
export declare const SPACE_MARK: Record<string, string>;
export declare const SPACE_KEYS: string[];
export declare const GLANCES: readonly (readonly [number, number])[];

export declare function hash(seed: string): () => number;
export declare function shade(c: string, f: number): string;
export declare function toHsl(hex: string): [number, number, number];
export declare function fromHsl(h: number, s: number, l: number): string;
export declare function familyPalette(space: string | null | undefined, r1: number, r2: number, r3: number): [string, string] | null;
export declare function buildSvgPath(shape: ShapeDef, rnd: () => number, options?: { jitter?: number }): string;

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface EyeGeometry {
  /** Eye in the 100×100 viewBox coordinate system. */
  x: number;
  y: number;
  width: number;
  height: number;
  pupil: Rect;
  iris: Rect;
  moonRight: boolean;
  oval: boolean;
}

export interface CreatureDescriptor {
  seed: string;
  shape: ShapeDef;
  shapeName: string;
  space: string;
  colors: [string, string];
  gradient: { angle: number; x1: number; y1: number; x2: number; y2: number };
  path: string;
  eye: EyeGeometry;
}

export interface DeriveOptions {
  space?: Space;
  palette?: [string, string];
  shape?: string;
  jitter?: number;
}

export declare function deriveCreature(seed: string, options?: DeriveOptions): CreatureDescriptor;

export interface SvgOptions extends DeriveOptions {
  /** Rendered width/height in px. Default 32; pass null for no width/height attributes. */
  size?: number | null;
  /** Gradient id. Defaults to a unique generated id. */
  id?: string;
}

export declare function creatureSVG(seed: string, options?: SvgOptions): string;
export declare function toDataURI(seed: string, options?: SvgOptions): string;

export interface CritterHandle {
  seed: string;
  descriptor: CreatureDescriptor;
  element: HTMLElement;
  eyeEl: HTMLElement;
  pupilEl: HTMLElement;
  /** Pixel geometry for the rendered size. */
  eye: Rect;
  pupil: Rect;
  hasGaze: boolean;
  reset(): void;
}

export type CritterElement = HTMLElement & { hashCritter: CritterHandle };

export interface RenderOptions extends DeriveOptions {
  /** Pixel size. Default 32. */
  size?: number;
  id?: string;
  /** When set, renders a <button> that calls onSelect(seed, element). */
  onSelect?: (seed: string, element: HTMLElement) => void;
}

export declare function renderCreature(seed: string, options?: RenderOptions): CritterElement;

export interface AnimatorOptions {
  interval?: number;
  paused?: boolean;
  random?: () => number;
}

export interface Animator {
  start(): void;
  stop(): void;
  tick(): void;
  pause(): void;
  resume(): void;
  readonly paused: boolean;
}

export declare function createAnimator(handles: CritterElement | CritterHandle | readonly (CritterElement | CritterHandle)[], options?: AnimatorOptions): Animator;

export interface GalleryOptions {
  count?: number;
  /** Pixel size. Default 32. */
  size?: number;
  space?: Space;
  animate?: boolean;
  labels?: boolean;
  seedPrefix?: string;
  batch?: number;
  customSeeds?: string[];
  onSelect?: (seed: string, element: HTMLElement) => void;
}

export interface GalleryController {
  render(): void;
  rerender(): void;
  update(patch: Partial<GalleryOptions>): void;
  setSize(size: number): void;
  setCount(count: number): void;
  setSpace(space: Space): void;
  reseed(): void;
  pause(): void;
  resume(): void;
  stop(): void;
  prepend(seed: string): void;
  destroy(): void;
  readonly creatures: CritterElement[];
  readonly state: GalleryOptions & { batch: number; customSeeds: string[] };
}

export declare function renderGallery(container: HTMLElement, options?: GalleryOptions): GalleryController;
