/**
 * Shared nameplate texture atlas.
 *
 * Every visible character used to own a separate offscreen canvas (+ 2D context) for its name label:
 * joining a crowded channel created hundreds of canvases in one frame, and alternating label textures
 * prevented the browser from batching `drawImage` calls. Labels now live in one atlas canvas packed
 * with a shelf allocator; when it fills up the atlas is cleared and labels re-render lazily.
 */

/**
 * k-th smallest (0-based) of `a[0..n)` via in-place quickselect (Hoare partition, O(n) average,
 * zero allocation). Reorders `a`. Used for the crowd nameplate distance cutoff.
 */
export function kthSmallest(a: Float64Array, n: number, k: number): number {
  let lo = 0;
  let hi = n - 1;
  while (lo < hi) {
    const pivot = a[(lo + hi) >> 1];
    let i = lo;
    let j = hi;
    while (i <= j) {
      while (a[i] < pivot) i++;
      while (a[j] > pivot) j--;
      if (i <= j) {
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
        i++;
        j--;
      }
    }
    if (k <= j) hi = j;
    else if (k >= i) lo = i;
    else break;
  }
  return a[k];
}

/** Pure (DOM-free) shelf packer: left-to-right rows, new row when the current one is full. */
export class ShelfPacker {
  private x = 0;
  private y = 0;
  private rowH = 0;

  constructor(
    readonly width: number,
    readonly height: number,
    private readonly pad = 1
  ) {}

  /** Top-left corner of a free `w` x `h` region, or null when the atlas is full. */
  alloc(w: number, h: number): { x: number; y: number } | null {
    if (w > this.width || h > this.height) return null;
    if (this.x + w > this.width) {
      this.y += this.rowH + this.pad;
      this.x = 0;
      this.rowH = 0;
    }
    if (this.y + h > this.height) return null;
    const at = { x: this.x, y: this.y };
    this.x += w + this.pad;
    if (h > this.rowH) this.rowH = h;
    return at;
  }

  reset(): void {
    this.x = 0;
    this.y = 0;
    this.rowH = 0;
  }
}

export interface AtlasLabel {
  /** Source rect in atlas pixels. */
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  /** Destination size in world pixels. */
  w: number;
  h: number;
}

export class LabelAtlas {
  readonly canvas: HTMLCanvasElement;
  private readonly g: CanvasRenderingContext2D;
  private readonly packer: ShelfPacker;
  /** Incremented every time the atlas is cleared (useful for diagnostics). */
  resets = 0;

  /** `onClear` runs whenever the atlas is wiped so callers can drop their cached `AtlasLabel`s. */
  constructor(
    size: number,
    private readonly scale: number,
    private readonly onClear: () => void = () => {}
  ) {
    this.canvas = document.createElement("canvas");
    this.canvas.width = size;
    this.canvas.height = size;
    this.g = this.canvas.getContext("2d")!;
    this.packer = new ShelfPacker(size, size);
  }

  /**
   * Allocate a `w` x `h` (world px) label and paint it with `paint(g)` in a local frame where (0,0) is
   * the label's top-left corner and 1 unit = 1 world px. Clears the whole atlas first if it is full.
   */
  add(w: number, h: number, paint: (g: CanvasRenderingContext2D) => void): AtlasLabel {
    const sw = Math.ceil(w * this.scale);
    const sh = Math.ceil(h * this.scale);
    let at = this.packer.alloc(sw, sh);
    if (!at) {
      this.clear();
      at = this.packer.alloc(sw, sh);
      if (!at) at = { x: 0, y: 0 }; // larger than the whole atlas: draw clipped rather than fail
    }
    const g = this.g;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(at.x, at.y, sw, sh);
    g.save();
    g.beginPath();
    g.rect(at.x, at.y, sw, sh);
    g.clip();
    g.setTransform(this.scale, 0, 0, this.scale, at.x, at.y);
    paint(g);
    g.restore();
    return { sx: at.x, sy: at.y, sw, sh, w, h };
  }

  clear(): void {
    this.g.setTransform(1, 0, 0, 1, 0, 0);
    this.g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.packer.reset();
    this.resets++;
    this.onClear();
  }
}
