/**
 * Lazy interior art packs: each pack is a separate code-split chunk (procedural pixel-art painters,
 * zero image requests), imported on first need and prefetched in the background after boot.
 */
import type { ArtPack } from "./types";

const IMPORTERS: Record<string, () => Promise<{ createArtPack(): ArtPack }>> = {
  boundaryhall: () => import("./boundaryhall"),
  mistylibrary: () => import("./mistylibrary"),
  eientei: () => import("./eientei"),
  villagehalls: () => import("./village_halls"),
  sanctuary: () => import("./sanctuary"),
  workshops: () => import("./workshops"),
  phantasm: () => import("./phantasm"),
  bamboo: () => import("./bamboo"),
  garden: () => import("./garden"),
  corridor: () => import("./corridor"),
  futons: () => import("./futons"),
  moon: () => import("./moon"),
  nether: () => import("./nether"),
  mansion: () => import("./mansion"),
  stacks: () => import("./stacks"),
  sisters: () => import("./sisters"),
  ballroom: () => import("./ballroom"),
  mayohiga: () => import("./mayohiga"),
  bookshop: () => import("./bookshop"),
};

const loaded = new Map<string, ArtPack>();
const pending = new Map<string, Promise<ArtPack | null>>();

/** The pack if it has finished loading (synchronous, for the render loop). */
export function getArtPack(name: string): ArtPack | null {
  return loaded.get(name) ?? null;
}

/** Start (or join) loading a pack. Unknown names resolve to null. */
export function loadArtPack(name: string): Promise<ArtPack | null> {
  const ready = loaded.get(name);
  if (ready) return Promise.resolve(ready);
  let p = pending.get(name);
  if (!p) {
    const importer = IMPORTERS[name];
    p = importer
      ? importer()
          .then((mod) => {
            const pack = mod.createArtPack();
            loaded.set(name, pack);
            return pack;
          })
          .catch(() => {
            pending.delete(name);
            return null;
          })
      : Promise.resolve(null);
    pending.set(name, p);
  }
  return p;
}
