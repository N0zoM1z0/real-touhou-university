export interface TileDef {
  code: string;
  index: number;
  name: string;
  walkable: boolean;
  color: string; // fallback / editor / minimap swatch color
}

export interface TileMapData {
  tileSize: number;
  origin: { x: number; y: number };
  width: number;
  height: number;
  rows: string[]; // rows[0] = origin.y (south), rows[height - 1] = origin.y + height - 1 (north)
}

export const BOSTON_TILES: TileDef[] = [
  { code: "W", index: 0,  name: "Misty Lake",         walkable: false, color: "#4692c4" },
  { code: "S", index: 1,  name: "Stone Embankment",   walkable: false, color: "#7c7a72" },
  { code: "B", index: 2,  name: "Vermilion Bridge",   walkable: true,  color: "#c49e70" },
  { code: "R", index: 3,  name: "Bridge Rail",        walkable: false, color: "#c23a30" },
  { code: "G", index: 4,  name: "Gensokyo Meadow",    walkable: true,  color: "#70b258" },
  { code: "F", index: 5,  name: "Sakura Meadow",      walkable: true,  color: "#7cc064" },
  { code: "P", index: 6,  name: "Shrine Gravel",      walkable: true,  color: "#e2ceaa" },
  { code: "K", index: 7,  name: "Village Earth",      walkable: true,  color: "#c4ab8b" },
  { code: "Q", index: 8,  name: "Boundary Plaza",     walkable: true,  color: "#ded6c6" },
  { code: "A", index: 9,  name: "Village Slate",      walkable: true,  color: "#848890" },
  { code: "H", index: 10, name: "Avenue Horiz",       walkable: true,  color: "#888c94" },
  { code: "V", index: 11, name: "Avenue Vert",        walkable: true,  color: "#888c94" },
  { code: "X", index: 12, name: "Magic Forest Moss", walkable: true,  color: "#3a7468" },
  { code: "Y", index: 13, name: "Maple Turf",        walkable: true,  color: "#5f9a4e" },
  { code: "C", index: 14, name: "Bamboo Moss",        walkable: true,  color: "#528e56" },
  { code: "D", index: 15, name: "Temple Sand",        walkable: true,  color: "#eadab6" },
  // Painted by the client over the moss tile: treetops that thin into the barrier's mist
  { code: "N", index: 14, name: "Hidden Forest",      walkable: false, color: "#3a5c4b" },
];

export const TILE_BY_CODE: Record<string, TileDef> = Object.fromEntries(
  BOSTON_TILES.map((t) => [t.code, t])
);

export function getTileCode(data: TileMapData, gx: number, gy: number): string {
  const lx = Math.round(gx) - data.origin.x;
  const ly = Math.round(gy) - data.origin.y;
  if (lx < 0 || ly < 0 || lx >= data.width || ly >= data.height) return "N";
  return data.rows[ly]?.[lx] ?? "N";
}

export function setTileCode(data: TileMapData, gx: number, gy: number, code: string): boolean {
  const lx = Math.round(gx) - data.origin.x;
  const ly = Math.round(gy) - data.origin.y;
  if (lx < 0 || ly < 0 || lx >= data.width || ly >= data.height) return false;
  const row = data.rows[ly];
  if (!row || row[lx] === code) return false;
  data.rows[ly] = row.slice(0, lx) + code + row.slice(lx + 1);
  return true;
}
