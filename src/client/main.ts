import { Aloof } from "../shared/aloof";
import { cleanKit } from "../shared/kit";
import { Ride, RIDE_COUNT, RIDES, rideSpec } from "../shared/rides";
import { HANDS, inHand, onPress } from "./touch";
import { tumble } from "../shared/ram";
import { lookSprite } from "../shared/toys";
import { seen as seenRide, setMyKit } from "./vehicles";
import { Riding } from "./riding";
import type { LinkKind } from "./link";
import { showPhoto } from "./photo_finish";
import { formatCampusTime } from "../shared/campus_clock";
import { DISGUISE_BASE, Flight } from "../shared/toys";
import { ToyBox } from "./toys";
import { clickThroughPerch, perchOf } from "./habits";
import { lookalikeLine } from "./lookalike";
import { TownGrid, Vec2, WorldData } from "../shared/grid";
import { doorstep, houseOf, HOUSES, plot, Whereabouts } from "../shared/houses";
import {
  allInteriorDoors,
  buildInteriorWorldData,
  cloneActivityState,
  getInteriorById,
  getInteriorForBuilding,
  InteriorDef,
  InteriorDoor,
  InteriorPortal,
  interiorPortalAt,
  INTERIORS,
  InteriorStation,
  isInteriorExitTile,
  moveDoor,
  registerInteriors,
  RoomActivityState,
} from "../shared/interiors";
import { Dir, vecToDir, VehicleKind } from "../shared/protocol";
import { getTileCode, type TileMapData } from "../shared/tiles";
import type { ActivityController } from "./activities";
import type { ThesisOffice } from "./thesis";
import type { IncidentDesk } from "./incident";
import type { Mischief } from "./mischief";
import type { CampusMusic } from "./campus_music";
import { faceSheet, Handbook } from "./handbook";
import { isStaticOnlyHost } from "./statichost";
import { setAmbientEnabled, setAmbientPreset } from "./ambient";
import { appUrl } from "./base";
import { DialogueController } from "./dialogue";
import type { MapEditor } from "./editor";
import { buzz } from "./haptics";
import { HudController } from "./hud";
import { dispatchInteraction, getNearbyPromptLabel } from "./interactions";
import { loadArtPack } from "./interiorart/loader";
import type { MinimapController } from "./minimap";
import { loadLocalRoom, NetClient } from "./net";
import { FramePhase, FrameTimeProfiler, SlowFrameWatchdog } from "./perf";
import { LocalPlayer, PendingInteract } from "./player";
import type { SortedPlacement } from "./renderer";
import { CampusRendererHost } from "./renderer_host";
import { playSfx } from "./sfx";
import { SpriteBank, TownConfig, WorldEntityDef } from "./sprites";
import { cleanStored, safeLocalGet, safeLocalSet, safeSessionGet, safeSessionSet } from "./stored";
import { TileMapRenderer } from "./tilemap";
import { findCableLinesAtTower, getCableEtaToStation, TransportController, YUKARI_GAPS } from "./transport";
import { BUS_STOPS, CampusBusSystem } from "./bus";
import { EasterEggController } from "./easter_eggs";
import { CampusLifeController } from "./campus_life";
import { UnnoticedPresence } from "./unnoticed";
import { WeatherController } from "./weather";
import { SpellFireworksController } from "./spell_fx";
import { BunbunmaruCameraController } from "./camera_mode";
import { FishingController, GENSOKYO_CATCHES } from "./fishing";
import { showNotice, showPlace } from "./notices";
import { PassportController } from "./passport";
import { setValue } from "./seal";
import { closeSheet, isSheetOpen } from "./sheet";
import { POKE_REST_MS } from "../shared/pranks";
import { clearingOf, GARDEN, stray, type Step } from "../shared/lost";
import { inMansion } from "../shared/mansion";
import { CORRIDOR, MOON, moonIsIn, PERIOD } from "../shared/moon";
import { mood } from "./interiorart/mood";
import type { LostWoods } from "./lost";
import { BENCHES, JIZO, PATIENCE_MS } from "../shared/strays";
import { AmbientCrittersController } from "./critters";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (typeof img.decode === "function") {
        img.decode().then(() => resolve(img)).catch(() => resolve(img));
      } else {
        resolve(img);
      }
    };
    img.onerror = reject;
    img.src = src;
  });
}

async function boot(): Promise<void> {
  cleanStored();
  const isCardMode = new URLSearchParams(location.search).has("card");
  if (isCardMode) {
    document.body.classList.add("card-capture");
  }

  // Nobody to connect to: the room comes with the page
  if (isStaticOnlyHost()) loadLocalRoom().catch(() => window.dispatchEvent(new Event("rtu-lost")));

  // Spawn-style boot-stall copy + abandoned-boot beacon (`spawn-kernel-curtain` / `spawn-boot-left`)
  const bootStartMs = performance.now();
  let bootStage = "init";
  let bootLeftSent = false;
  const bootSubEl = document.querySelector<HTMLElement>("#boot-curtain .boot-sub");
  window.addEventListener("rtu-lost", () => {
    window.clearTimeout(stallTimer1);
    window.clearTimeout(stallTimer2);
  });
  const stallTimer1 = window.setTimeout(() => {
    if (bootStage !== "shown" && bootSubEl) {
      bootSubEl.textContent = "Still crossing the Great Hakurei Barrier…";
    }
  }, 4000);
  const stallTimer2 = window.setTimeout(() => {
    if (bootStage !== "shown" && bootSubEl) {
      bootSubEl.textContent = "Taking longer than usual — still working on it…";
    }
  }, 9000);
  window.addEventListener("pagehide", () => {
    if (bootLeftSent || bootStage === "shown") return;
    bootLeftSent = true;
    try {
      const payload = JSON.stringify({
        stage: bootStage,
        elapsedMs: Math.round(performance.now() - bootStartMs),
        embedded: window.top !== window,
      });
      navigator.sendBeacon?.(appUrl("api/telemetry/boot-left"), new Blob([payload], { type: "application/json" }));
    } catch {}
  });

  // Zero-waterfall inline #arrival boot
  let arrival: {
    config: TownConfig;
    walkable: WorldData;
    entities: WorldEntityDef[];
    tiles?: TileMapData | null;
    tilesetDataUrl?: string;
    spawnAtlasFrames?: Record<string, [number, number, number, number]> | null;
    atlasFrames?: Record<string, [number, number, number, number]> | null;
    hashes?: Record<string, string>;
    /** Set by the Bun server once interiors were hot-reloaded: the bundled copy is stale. */
    liveInteriors?: boolean;
  } | null = null;
  const arrivalEl = document.getElementById("arrival");
  if (arrivalEl?.textContent) {
    try {
      arrival = JSON.parse(arrivalEl.textContent);
    } catch {}
  }

  let config: TownConfig;
  let walkableData: WorldData;
  let worldEntities: WorldEntityDef[];
  let groundImg: HTMLImageElement;
  let tilemap: TileMapRenderer | null = null;
  let contentHashes: Record<string, string> = arrival?.hashes ?? {};

  let spawnAtlasFrames: Record<string, [number, number, number, number]> | null = arrival?.spawnAtlasFrames ?? null;
  let atlasFrames: Record<string, [number, number, number, number]> | null = arrival?.atlasFrames ?? null;

  if (arrival) {
    config = arrival.config;
    walkableData = arrival.walkable;
    worldEntities = arrival.entities;
    const th = contentHashes["world/tileset.png"];
    if (arrival.tiles) {
      // Mount TileMapRenderer immediately with placeholder Image so WebSocket connects in parallel with tileset download!
      const placeholderImg = new Image();
      tilemap = new TileMapRenderer(arrival.tiles, placeholderImg);
      const tsSrc = arrival.tilesetDataUrl || appUrl(th ? `content/world/tileset.png?h=${th}` : "content/world/tileset.png");
      loadImage(tsSrc)
        .then((tsImg) => tilemap?.setTileset(tsImg))
        .catch(() => {});
      groundImg = new Image();
    } else {
      const gh = contentHashes["world/ground.png"];
      groundImg = new Image();
      loadImage(appUrl(gh ? `content/world/ground.png?h=${gh}` : "content/world/ground.png"))
        .then((img) => { groundImg = img; })
        .catch(() => {});
    }
  } else {
    let tilesData: TileMapData | null = null;
    let tsImg: HTMLImageElement | null = null;
    [config, walkableData, worldEntities, tilesData, tsImg, spawnAtlasFrames, atlasFrames] = await Promise.all([
      fetch(appUrl("content/config.json")).then((r) => r.json() as Promise<TownConfig>),
      fetch(appUrl("content/world/walkable.json")).then((r) => r.json() as Promise<WorldData>),
      fetch(appUrl("content/world/entities.json")).then((r) => r.json() as Promise<WorldEntityDef[]>),
      fetch(appUrl("content/world/tiles.json"))
        .then((r) => (r.ok ? (r.json() as Promise<TileMapData>) : null))
        .catch(() => null),
      loadImage(appUrl("content/world/tileset.png")).catch(() => null),
      fetch(appUrl("content/world/spawn_atlas.json"))
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
      fetch(appUrl("content/world/touhou_atlas.json"))
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    ]);
    if (tilesData && tsImg) {
      tilemap = new TileMapRenderer(tilesData, tsImg);
      groundImg = new Image();
    } else {
      groundImg = await loadImage(appUrl("content/world/ground.png"));
    }
  }

  let grid = new TownGrid(walkableData);
  const sprites = new SpriteBank();
  sprites.setHashes(contentHashes);
  let spawnAtlasReady = !spawnAtlasFrames;
  const decodeAndIngest = (
    src: string,
    framesRef: Record<string, [number, number, number, number]>,
    onDone?: () => void
  ) => {
    loadImage(src)
      .then((img) => {
        if (typeof createImageBitmap === "function") {
          return createImageBitmap(img)
            .then((bmp) => sprites.ingestAtlas(bmp, framesRef))
            .catch(() => sprites.ingestAtlas(img, framesRef));
        }
        sprites.ingestAtlas(img, framesRef);
      })
      .catch(() => sprites.clearAtlasPending(framesRef))
      .finally(() => onDone?.());
  };
  let worldAtlasStarted = false;
  let onWorldAtlasDone: (() => void) | null = null;
  const loadWorldAtlas = () => {
    if (worldAtlasStarted) return;
    worldAtlasStarted = true;
    if (!atlasFrames) {
      onWorldAtlasDone?.();
      return;
    }
    const ah = contentHashes["world/touhou_atlas.webp"] ?? contentHashes["world/touhou_atlas.json"];
    const atlasSrc = appUrl(ah ? `content/world/touhou_atlas.webp?h=${ah}` : "content/world/touhou_atlas.webp");
    decodeAndIngest(atlasSrc, atlasFrames, () => onWorldAtlasDone?.());
  };
  if (atlasFrames) sprites.expectAtlas(atlasFrames);
  if (spawnAtlasFrames) {
    sprites.expectAtlas(spawnAtlasFrames);
    const frames = spawnAtlasFrames;
    const sh = contentHashes["world/spawn_atlas.webp"] ?? contentHashes["world/spawn_atlas.json"];
    const spawnSrc = appUrl(sh ? `content/world/spawn_atlas.webp?h=${sh}` : "content/world/spawn_atlas.webp");
    faceSheet((sprite) => (frames[sprite] ? { src: spawnSrc, x: frames[sprite][0], y: frames[sprite][1] } : null));
    decodeAndIngest(spawnSrc, spawnAtlasFrames, () => {
      spawnAtlasReady = true;
      if (bootStage === "shown") loadWorldAtlas();
    });
  }

  let buildingList: SortedPlacement[] = [];
  let objectList: SortedPlacement[] = [];
  let interactables: WorldEntityDef[] = [];
  let worldVersion = 0;
  /** Things that have left their places for a while, and how often that has changed. */
  let away: ReadonlySet<string> = new Set();
  let awayVersion = 0;
  /** Never there in the first place, by whoever says so. Walls and doors stay where they are. */
  const unmade = new Map<string, ReadonlySet<string>>();
  /** We are having an instant to ourselves. */
  let standstill = false;
  /** Buses, birds and cats have stopped, for everybody, and people have not. */
  let halted = false;
  /** What time the sky thinks it is, while somebody is hanging from the clock. */
  let skyMinute: number | null = null;
  /** Houses that are out for a walk, and where the others are. */
  const afoot = new Set<string>();
  const houses = new Whereabouts();
  const isUnmade = (id: string): boolean => unmade.size > 0 && [...unmade.values()].some((s) => s.has(id));
  let everyObject: SortedPlacement[] = [];

  function rebuildWorldIndex(): void {
    worldVersion++;
    const maxY = grid.originY + grid.height - 1;
    buildingList = worldEntities
      .filter((e) => e.sprite && e.kind === "building" && !isUnmade(e.id) && !afoot.has(e.id))
      .map((e) => ({ ...e, sortY: (maxY - (e.y + (e.offY ?? 0)) + 1.0) * grid.tileSize + (e.pivotY ?? 16) }))
      .sort((a, b) => a.sortY - b.sortY);
    everyObject = worldEntities
      .filter((e) => e.sprite && (e.kind === "object" || e.kind === "prop"))
      .map((e) => ({ ...e, sortY: (maxY - (e.y + (e.offY ?? 0)) + 1.0) * grid.tileSize + (e.pivotY ?? 16) }))
      .sort((a, b) => a.sortY - b.sortY);
    objectList = away.size + unmade.size > 0 ? everyObject.filter((e) => !away.has(e.id) && !isUnmade(e.id)) : everyObject;
    interactables = worldEntities.filter((e) => Boolean(e.interact || e.interactPreset || e.transitStation) && !away.has(e.id) && !afoot.has(e.id) && (e.kind === "building" || !isUnmade(e.id)));
    // Prioritize sprites near spawn first so high-RTT links render spawn immediately;
    // off-screen sprites load lazily on-demand in renderer.ts.
    const sx = walkableData.spawn.x;
    const sy = walkableData.spawn.y;
    for (const e of worldEntities) {
      if (e.sprite && Math.abs(e.x - sx) <= 22 && Math.abs(e.y - sy) <= 18) {
        sprites.get(e.sprite);
      }
    }
    minimap?.markDirty();
  }

  /** Something has gone, or is back. The ground is where it was. */
  function rearranged(): void {
    awayVersion++;
    const v = worldVersion;
    rebuildWorldIndex();
    worldVersion = v;
  }

  let interiorsMod: typeof import("../shared/interiors") | null = null;
  let interiorsPromise: Promise<typeof import("../shared/interiors")> | null = null;
  function ensureInteriors(): Promise<typeof import("../shared/interiors")> {
    if (interiorsMod) return Promise.resolve(interiorsMod);
    if (!interiorsPromise) {
      interiorsPromise = import("../shared/interiors").then((m) => {
        interiorsMod = m;
        return m;
      });
    }
    return interiorsPromise;
  }

  let minimap: MinimapController | null = null;
  let minimapLoading: Promise<MinimapController> | null = null;
  let activities: ActivityController | null = null;
  let activitiesLoading: Promise<ActivityController> | null = null;
  let thesis: ThesisOffice | null = null;
  let incident: IncidentDesk | null = null;
  let incidentLoading: Promise<IncidentDesk> | null = null;
  let sceneInFrame = false;
  let mischief: Mischief | null = null;
  let wasFlying = false;
  let music: CampusMusic | null = null;
  let musicWanted = false;
  let followMusic: ((x: number, y: number) => void) | null = null;
  let musicFollowAt = 0;
  let thesisLoading: Promise<ThesisOffice> | null = null;
  rebuildWorldIndex();

  const skins = [...config.playableSkins];
  for (const fn of config.fixedNpcs) {
    if (!skins.some((s) => s.sprite === fn.sprite)) skins.push({ id: fn.id, name: fn.name, sprite: fn.sprite });
  }

  const spriteOfSkin = (i: number): string => skins[i]?.sprite ?? "";

  const hash = new URLSearchParams(location.hash.replace(/^#/, ""));
  let myName = hash.get("name") || safeLocalGet("regame.name");
  let mySkinIdx = hash.has("skin") ? Number(hash.get("skin")) : Number(safeLocalGet("regame.skin") || "-1");
  let sessionId = hash.get("sid") || safeSessionGet("regame.sid");
  let authToken = hash.get("tok") || safeLocalGet("regame.tok");
  if (hash.get("tok")) {
    safeLocalSet("regame.tok", authToken);
    try {
      // Strip sensitive handoff token from URL hash/history after persisting
      history.replaceState(history.state, "", location.pathname + location.search);
    } catch {}
  }
  if (!sessionId) {
    sessionId = Math.random().toString(36).slice(2) + Date.now().toString(36);
    safeSessionSet("regame.sid", sessionId);
  }
  // Channel (town instance): `?ch=N` deep link wins, else stay in this tab's last channel across refreshes
  const validChannel = (v: number) => (Number.isInteger(v) && v > 0 && v <= 4096 ? v : 0);
  let myChannel =
    validChannel(Number(new URLSearchParams(location.search).get("ch"))) ||
    validChannel(Number(safeSessionGet("regame.ch")));
  let savedState: {
    roomId?: string;
    x?: number;
    y?: number;
    dir?: number;
    returnX?: number;
    returnY?: number;
    vehicle?: number;
    boostUntilEpoch?: number;
    boostLabel?: string;
  } | null = null;
  try {
    const rawState = safeLocalGet("regame.state");
    if (rawState) savedState = JSON.parse(rawState);
  } catch {}
  // A newcomer gets an admission letter. Handoffs, deep links, card captures and embeds go straight in
  const newcomer =
    !myName && !savedState && !isCardMode && window.top === window && !hash.has("thesis") && !hash.has("skin") &&
    !["edit", "ch", "perf"].some((k) => new URLSearchParams(location.search).has(k));
  const arrivalLoading = newcomer ? import("./arrival").catch(() => null) : null;
  if (!Number.isFinite(mySkinIdx) || mySkinIdx < 0 || mySkinIdx >= config.playableSkins.length) {
    mySkinIdx = Math.floor(Math.random() * config.playableSkins.length);
  }
  if (!myName) myName = config.playableSkins[mySkinIdx]?.name || "Traveler";
  if (!hash.has("name") && !hash.has("skin")) {
    try {
      if (!localStorage.getItem("regame.name")) localStorage.setItem("regame.name", myName);
      if (localStorage.getItem("regame.skin") === null) localStorage.setItem("regame.skin", String(mySkinIdx));
    } catch {}
  }

  // Restore lightweight client-side persisted location & room (if still walkable)
  let activeInterior: InteriorDef | null = null;
  let activeInteriorGrid: TownGrid | null = null;
  let activeRoomState: RoomActivityState | null = null;
  let hasSavedSpawn = false;
  let initialSpawn: Vec2 = grid.randomWalkableNear(walkableData.spawn.x, walkableData.spawn.y, 4);
  let initialDir: Dir = Dir.Up; // A first arrival faces the shrine, up the approach
  let returnOutdoorPos: Vec2 = { x: initialSpawn.x, y: initialSpawn.y };

  if (savedState && typeof savedState === "object") {
    const savedDir =
      typeof savedState.dir === "number" && Number.isFinite(savedState.dir)
        ? ((Math.floor(savedState.dir) & 3) as Dir)
        : Dir.Down;
    const savedRoom = typeof savedState.roomId === "string" ? savedState.roomId : "outside";
    const hasCoords =
      typeof savedState.x === "number" && Number.isFinite(savedState.x) &&
      typeof savedState.y === "number" && Number.isFinite(savedState.y);

    if (savedRoom !== "outside") {
      const im = await ensureInteriors();
      const def = im.getInteriorById(savedRoom);
      if (def) {
        const inGrid = new TownGrid(im.buildInteriorWorldData(def));
        const rx = hasCoords ? Math.round(savedState.x!) : def.spawn.x;
        const ry = hasCoords ? Math.round(savedState.y!) : def.spawn.y;
        activeInterior = def;
        activeInteriorGrid = inGrid;
        activeRoomState = im.cloneActivityState(def.initialActivity);
        initialSpawn = inGrid.isWalkable(rx, ry) ? { x: rx, y: ry } : { x: def.spawn.x, y: def.spawn.y };
        initialDir = savedDir;
        const hasRet =
          typeof savedState.returnX === "number" && Number.isFinite(savedState.returnX) &&
          typeof savedState.returnY === "number" && Number.isFinite(savedState.returnY);
        const rOx = hasRet ? Math.round(savedState.returnX!) : def.returnDoor.x;
        const rOy = hasRet ? Math.round(savedState.returnY!) : def.returnDoor.y;
        returnOutdoorPos = grid.isWalkable(rOx, rOy) ? { x: rOx, y: rOy } : { x: def.returnDoor.x, y: def.returnDoor.y };
        hasSavedSpawn = true;
      }
    } else if (hasCoords) {
      const rx = Math.round(savedState.x!);
      const ry = Math.round(savedState.y!);
      if (grid.isWalkable(rx, ry)) {
        initialSpawn = { x: rx, y: ry };
        initialDir = savedDir;
        returnOutdoorPos = { x: rx, y: ry };
        hasSavedSpawn = true;
      }
    }
  }

  if (activeInterior?.art) void loadArtPack(activeInterior.art);
  setAmbientPreset(activeInterior?.ambient);

  const basePlayerSpeed = config.tuning?.playerSpeed ?? 4.2;
  const player = new LocalPlayer(initialSpawn, basePlayerSpeed);
  player.dir = initialDir;
  let turnedToastAt = -Infinity;
  player.isHiddenForest = (x, y) => !activeInterior && tilemap !== null && getTileCode(tilemap.getData(), x, y) === "N";
  player.onTurnedAround = () => {
    const at = performance.now();
    if (at - turnedToastAt < 6000) return;
    turnedToastAt = at;
    showSysToast("🌫 You were sure you were walking away.", 2800);
  };

  const canvas = document.getElementById("game") as HTMLCanvasElement;
  const renderer = new CampusRendererHost(canvas, (activeInteriorGrid ?? grid).tileToPixel(player.x, player.y));
  renderer.setInteriorHashes(contentHashes);

  // Building interior & vehicle runtime state (synced with server rooms)
  let nearbyStation: InteriorStation | null = null;
  let nearbyPortal: InteriorPortal | null = null;
  let nearbyDoor: { def: InteriorDef; door: InteriorDoor } | null = null;
  let portalCooldownUntil = 0;
  let pendingStation: InteriorStation | null = null;
  let myVehicle: VehicleKind =
    !activeInterior && savedState?.vehicle && Number.isInteger(savedState.vehicle) && savedState.vehicle > 0 && savedState.vehicle < RIDE_COUNT
      ? (savedState.vehicle as VehicleKind)
      : 0;
  let boostUntil = 0;
  let boostLabel = "";
  let lastBoostSec = -1;
  if (savedState?.boostUntilEpoch && Number.isFinite(savedState.boostUntilEpoch)) {
    const rem = Math.min(40_000, savedState.boostUntilEpoch - Date.now());
    if (rem > 500) {
      boostUntil = performance.now() + rem;
      boostLabel = typeof savedState.boostLabel === "string" ? savedState.boostLabel.slice(0, 32) : "☕ Caffeinated";
    }
  }
  const activeGrid = () => activeInteriorGrid ?? grid;

  let lastSavedKey = "";
  let lastSaveAt = 0;
  let mySitting = false;
  let seatReturnPos: Vec2 = { x: initialSpawn.x, y: initialSpawn.y };
  let seatedEntityId: string | null = null;
  let seatedSince = 0;
  let benchSighs = 0;

  /** Benches have feelings, and four legs. */
  function benchPatience(now: number): void {
    if (!mySitting || activeInterior || dialogue.isOpen || isAnyUiBusy() || !BENCHES.some((b) => Math.hypot(b.x - player.x, b.y - player.y) < 0.8)) return;
    const u = (now - seatedSince) / PATIENCE_MS;
    if (u >= 0.45 && benchSighs === 0) {
      benchSighs = 1;
      showNotice("The bench creaks. It sounds rather like a sigh.", 3000);
    } else if (u >= 0.8 && benchSighs === 1) {
      benchSighs = 2;
      showNotice("The bench shifts its weight. You did not move.", 3000);
    } else if (u >= 1) {
      seatedSince = now;
      benchSighs = 0;
      net.sendToy({ k: "bench", x: player.x, y: player.y });
    }
  }
  let activeBenchDialogueEntity: WorldEntityDef | null = null;
  let enteringRoomGen = 0;
  let entering: { id: string; done: Promise<void> } | null = null;

  function isBenchEntity(ent: WorldEntityDef): boolean {
    return (
      ent.interactPreset === "bench" ||
      ent.interactPreset === "wooden_bench" ||
      Boolean(ent.sprite?.includes("wooden_bench")) ||
      Boolean(ent.sprite?.includes("common_bench")) ||
      Boolean(ent.sprite?.includes("killian_stone_bench")) ||
      Boolean(ent.sprite?.includes("cafe_table"))
    );
  }

  // Inspectable props and seats of art-pack interiors, as WorldEntityDefs for findNearby / clicks / sitting
  const interiorEntityCache = new WeakMap<InteriorDef, WorldEntityDef[]>();
  function interiorEntities(def: InteriorDef | null): WorldEntityDef[] {
    if (!def) return [];
    let list = interiorEntityCache.get(def);
    if (!list) {
      list = [];
      for (const p of def.props ?? []) {
        const seats = p.seats?.length ?? 0;
        if (!p.interact && seats === 0) continue;
        const footprint: [number, number][] = [];
        for (let dy = 0; dy < (p.h ?? 1); dy++) for (let dx = 0; dx < (p.w ?? 1); dx++) footprint.push([dx, dy]);
        list.push({
          id: p.id,
          kind: "object",
          layer: 10,
          sprite: p.sprite,
          x: p.x,
          y: p.y,
          footprint,
          interact: p.interact ? { speaker: p.interact.speaker, facts: p.interact.facts } : undefined,
          interactPreset: seats > 0 ? "bench" : undefined,
        });
      }
      interiorEntityCache.set(def, list);
    }
    return list;
  }

  /** Swap in the live interior definitions (hot reload; the bundle carries the build-time copy). */
  function refreshInteriors(hash: string | undefined): Promise<void> {
    return fetch(appUrl(hash ? `content/world/interiors.json?h=${hash}` : "content/world/interiors.json"))
      .then((r) => (r.ok ? (r.json() as Promise<InteriorDef[]>) : null))
      .then((d) => {
        if (!Array.isArray(d)) return;
        registerInteriors(d);
        if (activeInterior) {
          const next = getInteriorById(activeInterior.id);
          if (next) {
            activeInterior = next;
            activeInteriorGrid = new TownGrid(buildInteriorWorldData(next));
          }
        }
      })
      .catch(() => {});
  }

  function persistPlayerState(force = false, nowMs?: number): void {
    const now = nowMs ?? performance.now();
    // Skip synchronous localStorage IPC while actively walking; saves immediately on stop, room-switch, or pagehide
    if (!force && (player.moving || now - lastSaveAt < 1000)) return;
    const roomId = activeInterior?.id ?? "outside";
    const rx = mySitting ? Math.round(seatReturnPos.x) : Math.round(player.x);
    const ry = mySitting ? Math.round(seatReturnPos.y) : Math.round(player.y);
    const retX = activeInterior ? Math.round(returnOutdoorPos.x) : rx;
    const retY = activeInterior ? Math.round(returnOutdoorPos.y) : ry;
    const key = `${roomId}:${rx}:${ry}:${player.dir}:${retX}:${retY}:${myVehicle}`;
    if (!force && key === lastSavedKey) return;
    lastSavedKey = key;
    lastSaveAt = now;
    try {
      const boostRem = boostUntil - now;
      localStorage.setItem(
        "regame.state",
        JSON.stringify({
          roomId,
          x: rx,
          y: ry,
          dir: player.dir,
          returnX: activeInterior ? retX : undefined,
          returnY: activeInterior ? retY : undefined,
          vehicle: !activeInterior && myVehicle !== 0 ? myVehicle : undefined,
          boostUntilEpoch: boostRem > 500 ? Math.round(Date.now() + boostRem) : undefined,
          boostLabel: boostRem > 500 ? boostLabel : undefined,
        })
      );
    } catch {}
  }

  /** Behind a friend on a ride, or off again. */
  function climbOn(): boolean {
    if (activeInterior || transport.isActive() || busSystem.isRiding()) return false;
    if (riding.towed) {
      riding.letGo();
      return true;
    }
    const by = riding.offer();
    if (by) riding.accept(by.id, performance.now());
    return by !== null;
  }

  /** What E does on foot, and the round button on a phone. */
  function act(): boolean {
    if (mySitting) {
      standUp();
      return true;
    }
    if (climbOn()) return true;
    const passing = activeInterior || transport.isActive() || busSystem.isRiding() || standstill || toys.holdsStill() ? null : busSystem.findNearbyBus(player.x, player.y, 3.2);
    if (passing) {
      if (myVehicle !== 0) setVehicle(0, false);
      busSystem.boardBus(passing.index, null);
      passport.award("bus_rider");
    } else if (activeInterior && nearbyStation) interactWithStation(nearbyStation);
    else if (!activeInterior && nearbyDoor) enterBuilding(nearbyDoor.def, nearbyDoor.door);
    else if (player.nearbyTarget) interactWith(player.nearbyTarget);
    else if (activeInterior && nearbyPortal) usePortal(nearbyPortal);
    else return false;
    return true;
  }

  /** The way off whatever is carrying us, for a phone. Everybody else reads it on the slip. */
  const wayOff = (): string | null => {
    if (!HANDS || activeInterior) return null;
    if (busSystem.isRiding() || transport.mode === "cablecar") return "Hop off";
    return transport.mode === "boat" ? "Dock" : transport.mode === "catapult_aim" ? "Climb out" : null;
  };

  /** A tea bowl only holds the thumb-sized. */
  const fits = (ride: number): boolean => ride !== Ride.Bowl || toys.sizeOf(0, performance.now()) < 1;

  const nextRide = (step = 1): VehicleKind => {
    let next = myVehicle >= RIDE_COUNT ? 0 : myVehicle;
    do next = (next + step + RIDE_COUNT) % RIDE_COUNT;
    while (!fits(next));
    return next as VehicleKind;
  };

  function setVehicle(next: VehicleKind, announce = true): void {
    if (activeInterior && next !== 0) return;
    if (myVehicle === next) return;
    if (!fits(next)) {
      showSysToast("You are far too large for a tea bowl. There is a Miracle Mallet in the Human Village.", 4200);
      return;
    }
    if (myVehicle === Ride.Tow) {
      riding.letGo();
      return;
    }
    if (player.drive.overWater && !rideSpec(next).water) {
      riding.overboard("Splash. That was not the place to get off.");
      return;
    }
    myVehicle = player.ride = next;
    riding.mounted(next, announce);
    hud.setVehicle(myVehicle);
    persistPlayerState(true);
    if (next !== 0) {
      playSfx(next === Ride.Orb ? "transit" : next === Ride.Scooter ? "moto" : "bike");
      buzz("selection");
    } else if (announce) {
      buzz("light");
    }
  }

  let lastDistrict = "";
  let lastDistrictInteriorId = "";
  let lastDistrictTx = NaN;
  let lastDistrictTy = NaN;
  let lastPromptScanAt = 0;

  const transport = new TransportController({
    onLaunch: (leg) => net.sendToy({ k: "fly", ...leg }),
    onBump: (x, y) => toys.rough.bumped(x, y, performance.now()),
    skid: (x, y, dx, dy, tiles) => {
      const at = { x: Math.round(x), y: Math.round(y) };
      if (!toys.slick(at.x, at.y)) return null;
      return tumble(at.x, at.y, dx, dy, tiles, (tx, ty) => (grid.isWalkable(tx, ty) || toys.ice(tx, ty)) && !grid.isTaken(tx, ty, net.myId)) ?? at;
    },
    catchFall: (x, y) => Math.abs(x + 34) <= 1.7 && Math.abs(y + 19.5) <= 1.3,
    onArrive: (x, y, mode, summary, flight) => {
      player.snapTo(x, y);
      player.path.length = 0;
      player.pending = null;
      net.sendTransport(mode, x, y);
      persistPlayerState(true);
      if (summary) showNotice(summary, 3200);
      if (flight) {
        if (flight.bath) {
          const spring = worldEntities.find((e) => e.sprite?.includes("hakurei_onsen"));
          if (spring) sitOnEntity(spring);
        }
        toys.landed(flight, flight.bath);
        if (flight.ice > 0) mischief?.note("flop");
      }
      if (mode === "catapult" && flight?.style === Flight.Catapult) passport.award("catapult_ace");
      else if (mode === "gap") passport.award("gap_traveler");
    },
    onToast: (text) => showNotice(text, 2400),
    onBoatFish: () => {
      if (!activeInterior && !isBatch3ModalOpen()) {
        fishing.open("Misty Lake Lotus Rowboat");
      }
    },
  });

  let lastBusAoiSyncAt = 0;
  let lastBusAoiX = 0;
  let lastBusAoiY = 0;
  const busSystem = new CampusBusSystem({
    onArrive: (x, y, summary) => {
      player.snapTo(x, y);
      player.path.length = 0;
      player.pending = null;
      net.sendTransport("bus", x, y);
      persistPlayerState(true);
      if (summary) showNotice(summary, 3000);
    },
    onToast: (text) => showNotice(text, 2400),
  });

  const easterEggs = new EasterEggController({
    onToast: (text, durationMs = 3000) => showNotice(text, durationMs),
    onBubble: (text) => {
      player.chatText = text;
      player.chatUntil = performance.now() + 4800;
      net.sendChat(text);
    },
    onBoost: (durationMs, label) => {
      const nextUntil = performance.now() + durationMs;
      if (nextUntil > boostUntil) {
        boostUntil = nextUntil;
        boostLabel = label;
        persistPlayerState(true);
      }
    },
    onMochiComplete: () => {
      passport.award("mochi_drummer");
    },
  });

  // --- Weather, fireworks, the newspaper, fishing and the stamp card ---
  const showSysToast = (text: string, durationMs = 3000) => showNotice(text, durationMs);
  renderer.setCallbacks({ onToast: showSysToast });
  const weather = new WeatherController();
  const spellFx = new SpellFireworksController();
  const critters = new AmbientCrittersController();
  const unnoticed = new UnnoticedPresence();
  const campusLife = new CampusLifeController({
    onToast: showSysToast,
    onPresent: (total) => {
      playSfx("stamp");
      buzz("success");
      const until = performance.now() + 30_000;
      if (until > boostUntil) {
        boostUntil = until;
        boostLabel = "📜 On time!";
      }
      mischief?.note("present");
      showSysToast(`📜 "Present!" — Keine marks you on time. (${total} total)`, 3800);
    },
    onHeadbutt: (total) => {
      mischief?.note("headbutt");
      easterEggs.headbutt(player.x, player.y, performance.now(), grid);
      player.path.length = 0;
      player.chatText = "💫 …I'm late, aren't I.";
      player.chatUntil = performance.now() + 4200;
      showSysToast(`💥 Dean Keine's Headbutt! "Tardiness is history repeating itself." (No. ${total})`, 4200);
    },
  });
  const openTimetable = () => {
    if (isAnyUiBusy() || transport.isActive() || busSystem.isRiding()) return;
    campusLife.openTimetable(() => void openThesis());
  };
  document.getElementById("clock-pill")?.addEventListener("click", openTimetable);
  document.getElementById("timetable-btn")?.addEventListener("click", openTimetable);
  /** One has to have used the one in the workshop. After that Nitori lets it come along. */
  const terminal = (): void => {
    let mine = false;
    try {
      mine = localStorage.getItem("rtu.tty") !== null;
    } catch {}
    if (mine) toys.outings.open("tty");
    else showSysToast("There is a terminal in the Kappa Workshop, on the bench by the north wall. Use that one first, and Nitori will lend you one to carry about.", 6000);
  };
  document.getElementById("tty-btn")?.addEventListener("click", terminal);
  /** The set stands outside Kourindou. Having watched it once, one has it anywhere. */
  const television = (): void => {
    let mine = false;
    try {
      mine = localStorage.getItem("rtu.tv") !== null;
    } catch {}
    if (mine) toys.outings.open("tv");
    else showSysToast("There is a television on a crate outside Kourindou. Watch that one first, and Rinnosuke will let you have a smaller one.", 6000);
  };
  document.getElementById("tv-btn")?.addEventListener("click", television);
  document.getElementById("thesis-btn")?.addEventListener("click", () => void openThesis());
  const weatherBtn = document.getElementById("weather-btn");
  const spellBtn = document.getElementById("spell-btn");
  const spellCycleBtn = document.getElementById("spell-cycle-btn");
  const photoBtn = document.getElementById("photo-btn");
  const passportBtn = document.getElementById("passport-btn");

  const syncWeatherBtn = () => {
    setValue(weatherBtn, weather.getMeta().shortLabel);
  };
  const syncSpellBtn = () => {
    setValue(spellBtn, spellFx.getStyle().shortName);
  };
  const syncPassportBtn = () => {
    setValue(passportBtn, `${passport.getCount()}/${passport.getTotal()}`);
  };

  const passport = new PassportController({
    onToast: showSysToast,
    onChange: () => syncPassportBtn(),
  });
  const fishing = new FishingController({
    onToast: showSysToast,
    onBubble: (text) => {
      player.chatText = text;
      player.chatUntil = performance.now() + 4800;
      net.sendChat(text);
    },
    onBoost: (durationMs, label) => {
      const nextUntil = performance.now() + durationMs;
      if (nextUntil > boostUntil) {
        boostUntil = nextUntil;
        boostLabel = label;
        persistPlayerState(true);
      }
    },
    onCatchLogged: (_item, _isNew, total) => {
      if (total >= 3) passport.award("lake_angler");
    },
  });
  if (fishing.getCaughtCount() >= 3 && !passport.hasStamp("lake_angler")) {
    passport.award("lake_angler");
  }

  const cameraMode = new BunbunmaruCameraController({
    getCanvas: () => renderer.getActiveCanvas(),
    captureRegion: (ctx, sx, sy, sw, sh, dx, dy, dw, dh) =>
      renderer.captureActiveFrame(ctx, sx, sy, sw, sh, dx, dy, dw, dh),
    scanFrame: (vfRect) => {
      const curG = activeGrid();
      const use3DProj = !activeInterior && renderer.is3DActive();
      const tl = renderer.screenToTile(vfRect.left, vfRect.top, curG);
      const br = renderer.screenToTile(vfRect.right, vfRect.bottom, curG);
      const tr = use3DProj ? renderer.screenToTile(vfRect.right, vfRect.top, curG) : br;
      const bl = use3DProj ? renderer.screenToTile(vfRect.left, vfRect.bottom, curG) : tl;
      const minX = Math.min(tl.x, br.x, tr.x, bl.x) - 1.5;
      const maxX = Math.max(tl.x, br.x, tr.x, bl.x) + 1.5;
      const minY = Math.min(tl.y, br.y, tr.y, bl.y) - 1.5;
      const maxY = Math.max(tl.y, br.y, tr.y, bl.y) + 1.5;
      const inViewfinder = (tx: number, ty: number, elev = 0.4): boolean => {
        if (use3DProj) {
          const pt = renderer.projectTileToClient(tx, ty, elev);
          return Boolean(
            pt &&
            pt.visible &&
            pt.x >= vfRect.left - 18 &&
            pt.x <= vfRect.right + 18 &&
            pt.y >= vfRect.top - 18 &&
            pt.y <= vfRect.bottom + 18
          );
        }
        return tx >= minX && tx <= maxX && ty >= minY && ty <= maxY;
      };
      sceneInFrame = !activeInterior && Boolean(incident?.photographed((x, y) => inViewfinder(x, y)));
      const visibleNpcs: string[] = [];
      for (const e of net.entities.values()) {
        if (inViewfinder(e.tx, e.ty, 0.6)) {
          if (e.name && !visibleNpcs.includes(e.name)) visibleNpcs.push(e.name);
        }
      }
      const landmarks: string[] = [];
      if (!activeInterior) {
        // Rare live lake cameos (Periscope / Wakasagihime) get front-page headline priority!
        for (const rare of critters.describeRareCameosInBounds(minX, maxX, minY, maxY)) {
          if (!landmarks.includes(rare)) landmarks.push(rare);
        }
        const landmarkLabels: Array<[string, string]> = [
          ["hakurei_onsen", "Hakurei Shrine Onsen"],
          ["sunflower_arbor", "Yuuka's Garden of the Sun"],
          ["festival_yagura", "Human Village Festival Yagura"],
          ["floating_torii", "Misty Lake Floating Torii"],
          ["fishing_deck", "Misty Lake Angling Pier"],
          ["palanquin_anchor", "Palanquin Sky Anchor"],
          ["autumn_bonfire", "Aki Sisters' Autumn Bonfire"],
          ["witch_cauldron", "Forest of Magic Witch Cauldron"],
          ["scarlet_clock_tower", "Scarlet Devil Clock Tower"],
          ["myouren_bell_pavilion", "Myouren Temple Bronze Bell"],
          ["hisoutensoku_statue", "Hisoutensoku Giant Automaton"],
          ["eientei_mortar", "Eientei Lunar Mochi Mortar"],
          ["kappa_cable_tower", "Kappa Aerial Cable Car"],
          ["yukari_gap_rift", "Yukari's Floating Gap"],
        ];
        for (const ent of worldEntities) {
          if (!ent.sprite) continue;
          if (!inViewfinder(ent.x, ent.y, 1.0)) continue;
          for (const [key, label] of landmarkLabels) {
            if (ent.sprite.includes(key) && !landmarks.includes(label)) {
              landmarks.push(label);
            }
          }
          if (landmarks.length >= 2) break;
        }
        if (landmarks.length < 2) {
          for (const crit of critters.describeInBounds(minX, maxX, minY, maxY)) {
            if (!landmarks.includes(crit)) landmarks.push(crit);
            if (landmarks.length >= 2) break;
          }
        }
      }
      const recent = spellFx.wasCastRecently(performance.now(), 5500);
      const transitMode = activeInterior
        ? "interior"
        : busSystem.isRiding()
          ? "bus"
          : transport.mode !== "idle"
            ? transport.mode
            : "foot";
      const dist = activeInterior
        ? activeInterior.title
        : detectDistrict(Math.round((tl.x + br.x) * 0.5), Math.round((tl.y + br.y) * 0.5));
      return {
        photographer: myName || "Scholar",
        district: dist,
        weather: weather.mode,
        visibleNpcs,
        landmarks,
        transitMode,
        recentSpell: recent.recent ? recent.spellName : "",
        inInterior: Boolean(activeInterior),
      };
    },
    onSnapComplete: (story) => {
      showSysToast(`📰 Bunbunmaru Scoop #${story.issueNo} printed! Ready to download!`, 3200);
      passport.award("aya_reporter");
      mischief?.note("photo");
      if (sceneInFrame) incident?.developPhoto();
    },
  });

  const isBatch3ModalOpen = () => fishing.isOpen() || isSheetOpen() || cameraMode.isOpen();
  const closeBatch3Modals = () => {
    fishing.close();
    closeSheet();
    cameraMode.close();
  };

  const triggerWeatherCycle = () => {
    if (activeInterior) {
      showSysToast("☀ Step outside to shift Gensokyo Incident Weather!", 2400);
      return;
    }
    const meta = weather.cycle(performance.now());
    syncWeatherBtn();
    playSfx("gap");
    buzz("selection");
    showSysToast(meta.toast, 3400);
    if (meta.id !== "clear") passport.award("incident_witness");
  };

  const triggerSpellCast = () => {
    if (activeInterior) {
      showSysToast("🎇 Spell-Card Fireworks are outdoor-only (Reimu's indoor safety rule!)", 2600);
      return;
    }
    if (transport.isActive() || busSystem.isRiding()) {
      showSysToast("🎇 Disembark before declaring a Spell-Card Firework!", 2200);
      return;
    }
    const now = performance.now();
    const res = spellFx.cast(player.x, player.y, now, grid, net.entities.values());
    if (!res.ok) {
      if (spellBtn) {
        spellBtn.style.opacity = "0.6";
        window.setTimeout(() => { if (spellBtn) spellBtn.style.opacity = "1"; }, 220);
      }
      return;
    }
    net.sendToy({ k: "spell", x: player.x, y: player.y, a: spellFx.styleIndex });
    buzz("selection");
    player.chatText = res.style.playerBubble;
    player.chatUntil = now + 3800;
    showSysToast(
      `🎇 ${res.style.spellCard}!${res.reactedCount > 0 ? ` (${res.reactedCount} nearby cheering!)` : " (Shift+G or ↻ to switch)"}`,
      3000,
    );
    passport.award("spell_caster");
  };

  const triggerSpellStyleCycle = () => {
    const st = spellFx.cycleStyle();
    syncSpellBtn();
    playSfx("chat");
    buzz("light");
    showSysToast(`🎇 Spell-Card Pattern: ${st.icon} ${st.spellCard} (Press G to cast!)`, 2800);
  };

  syncWeatherBtn();
  syncSpellBtn();
  syncPassportBtn();

  const isAnyUiBusy = () =>
    hud.isModalOpen || Boolean(activities?.isOpen) || Boolean(thesis?.isOpen) || Boolean(incident?.isOpen) || easterEggs.isModalOpen() || isBatch3ModalOpen();

  weatherBtn?.addEventListener("click", () => {
    if (isAnyUiBusy()) return;
    triggerWeatherCycle();
  });
  let spellLongPressTimer: ReturnType<typeof setTimeout> | null = null;
  let spellLongPressed = false;
  spellBtn?.addEventListener("pointerdown", (ev) => {
    if (ev.pointerType !== "touch") return;
    spellLongPressed = false;
    spellLongPressTimer = setTimeout(() => {
      spellLongPressed = true;
      if (!isAnyUiBusy()) triggerSpellStyleCycle();
    }, 450);
  });
  const clearSpellLongPress = () => {
    if (spellLongPressTimer !== null) {
      clearTimeout(spellLongPressTimer);
      spellLongPressTimer = null;
    }
  };
  spellBtn?.addEventListener("pointerup", clearSpellLongPress);
  spellBtn?.addEventListener("pointercancel", clearSpellLongPress);
  spellBtn?.addEventListener("click", (ev) => {
    if (spellLongPressed) {
      spellLongPressed = false;
      return;
    }
    if (isAnyUiBusy()) return;
    if (ev.shiftKey) triggerSpellStyleCycle();
    else triggerSpellCast();
  });
  spellBtn?.addEventListener("contextmenu", (ev) => {
    ev.preventDefault();
    if (isAnyUiBusy()) return;
    triggerSpellStyleCycle();
  });
  spellCycleBtn?.addEventListener("click", () => {
    if (isAnyUiBusy()) return;
    triggerSpellStyleCycle();
  });
  photoBtn?.addEventListener("click", () => {
    photoBtn.blur();
    if (cameraMode.isOpen()) {
      cameraMode.close();
      return;
    }
    if (hud.isModalOpen || Boolean(activities?.isOpen) || easterEggs.isModalOpen() || fishing.isOpen() || passport.isOpen()) return;
    dialogue.close();
    minimap?.setExpanded(false);
    cameraMode.openViewfinder();
  });
  passportBtn?.addEventListener("click", () => {
    passportBtn.blur();
    if (passport.isOpen()) {
      passport.close();
      return;
    }
    if (hud.isModalOpen || Boolean(activities?.isOpen) || easterEggs.isModalOpen() || fishing.isOpen() || cameraMode.isOpen()) return;
    dialogue.close();
    minimap?.setExpanded(false);
    passport.open();
  });
  let omikujiTimer: ReturnType<typeof setTimeout> | null = null;
  const clearOmikujiTimer = () => {
    if (omikujiTimer !== null) {
      clearTimeout(omikujiTimer);
      omikujiTimer = null;
    }
  };
  let frozenTransitClockSec: number | null = null;

  function sitOnEntity(ent: WorldEntityDef): void {
    const g = activeGrid();
    // Interiors: seats come from the prop definition; outdoors: 2 slots per bench / café table
    const prop = activeInterior ? activeInterior.props?.find((p) => p.id === ent.id) : undefined;
    if (activeInterior && !prop?.seats?.length) return;
    if (!mySitting) {
      const rx = Math.round(player.x);
      const ry = Math.round(player.y);
      if (g.isWalkable(rx, ry)) {
        seatReturnPos = { x: rx, y: ry };
      } else {
        seatReturnPos =
          g.findNearestWalkable(ent.x, ent.y - 1, 3, net.myId) ??
          g.findNearestWalkable(ent.x, ent.y, 4, net.myId) ??
          { x: ent.x, y: ent.y - 1 };
      }
    }
    if (myVehicle !== 0) setVehicle(0, false);

    // 2 seats per bench, café table, Hakurei Onsen bath rim, or Yuuka's Sunflower Arbor bench!
    const isCafe = !prop && Boolean(ent.sprite?.includes("cafe_table"));
    const isOnsenSeat = !prop && Boolean(ent.sprite?.includes("hakurei_onsen"));
    const isArborSeat = !prop && Boolean(ent.sprite?.includes("sunflower_arbor"));
    const slots: Array<{ x: number; y: number; dir: Dir }> = prop
      ? prop.seats!.map((st) => ({ x: st.x, y: st.y, dir: (st.dir & 3) as Dir }))
      : isCafe
        ? [
            { x: ent.x - 0.44, y: ent.y + 0.02, dir: Dir.Right },
            { x: ent.x + 0.44, y: ent.y + 0.02, dir: Dir.Left },
          ]
        : isOnsenSeat || isArborSeat
          ? [
              { x: ent.x - 0.36, y: ent.y - 0.02, dir: Dir.Down },
              { x: ent.x + 0.36, y: ent.y - 0.02, dir: Dir.Down },
            ]
          : [
              { x: ent.x - 0.26, y: ent.y + 0.08, dir: Dir.Down },
              { x: ent.x + 0.26, y: ent.y + 0.08, dir: Dir.Down },
            ];

    const slotOccupied = (sx: number, sy: number) => {
      for (const r of net.entities.values()) {
        if (!r.isNpc && r.sitting && Math.hypot(r.x - sx, r.y - sy) < 0.32) return true;
      }
      return false;
    };

    // Nearest free slot to where the player walked up from
    let chosen: { x: number; y: number; dir: Dir } | null = null;
    let bestD = Infinity;
    for (const slot of slots) {
      if (slotOccupied(slot.x, slot.y)) continue;
      const d = Math.hypot(player.x - slot.x, player.y - slot.y);
      if (d < bestD) {
        bestD = d;
        chosen = slot;
      }
    }
    if (!chosen) {
      player.chatText = isCafe ? "☕ Both chairs are taken!" : "🪑 Every seat here is taken!";
      player.chatUntil = performance.now() + 2600;
      buzz("warning");
      return;
    }

    player.seatAt(chosen.x, chosen.y, chosen.dir);
    mySitting = true;
    seatedEntityId = ent.id;
    seatedSince = performance.now();
    benchSighs = 0;
    hud.setSitting(true);
    playSfx("step");
    buzz("selection");
    persistPlayerState(true);
  }

  function standUp(silent = false, dirVec?: { dx: number; dy: number }): void {
    if (!mySitting) return;
    mySitting = false;
    seatedEntityId = null;
    hud.setSitting(false);
    const g = activeGrid();
    let dest: Vec2 | null = null;
    let standDir: Dir = Dir.Down;
    if (dirVec && (dirVec.dx !== 0 || dirVec.dy !== 0)) {
      standDir = vecToDir(dirVec.dx, dirVec.dy, Dir.Down);
      const candX = Math.round(player.x) + dirVec.dx;
      const candY = Math.round(player.y) + dirVec.dy;
      if (g.isWalkable(candX, candY) && !g.isBlocked(candX, candY, net.myId)) {
        dest = { x: candX, y: candY };
      }
    }
    if (!dest) {
      dest = g.isWalkable(seatReturnPos.x, seatReturnPos.y)
        ? seatReturnPos
        : g.findNearestWalkable(player.x, player.y - 1, 4, net.myId) ??
          (activeInterior
            ? { x: activeInterior.spawn.x, y: activeInterior.spawn.y }
            : grid.randomWalkableNear(walkableData.spawn.x, walkableData.spawn.y, 4));
    }
    player.correctTo(dest.x, dest.y, standDir);
    if (!silent) buzz("light");
    persistPlayerState(true);
  }

  // Lazy-load MapEditor (~20 KB) only when user clicks Edit, presses F2, or opens ?edit
  let editor: MapEditor | null = null;
  let editorLoading: Promise<MapEditor> | null = null;
  function ensureEditor(enableOnLoad = true): Promise<MapEditor> {
    if (editor) {
      if (enableOnLoad) editor.setEnabled(true);
      return Promise.resolve(editor);
    }
    if (!editorLoading) {
      editorLoading = import("./editor").then(({ MapEditor: EditorCtor }) => {
        const inst = new EditorCtor({
          getGrid: () => grid,
          getTileMap: () => tilemap,
          getSprites: () => sprites,
          getWalkableData: () => walkableData,
          getEntities: () => worldEntities,
          setEntities: (next) => { worldEntities = next; },
          getPlayerTile: () => ({ x: Math.round(player.x), y: Math.round(player.y) }),
          onChanged: rebuildWorldIndex,
        });
        editor = inst;
        if (enableOnLoad && !inst.enabled) inst.setEnabled(true);
        return inst;
      });
    }
    editorLoading.catch(() => { editorLoading = null; });
    return editorLoading;
  }
  document.getElementById("edit-btn")?.addEventListener("click", () => {
    if (!editor) void ensureEditor(true);
  });
  if (new URLSearchParams(location.search).has("edit")) {
    void ensureEditor(true);
  }

  const dialogue = new DialogueController((npcId) => net.sendTalk(npcId, false));
  dialogue.greetingFor = (id) => lookalikeLine(id, skins[mySkinIdx]?.id ?? "");

  function ensureActivities(): Promise<ActivityController> {
    if (activities) return Promise.resolve(activities);
    if (!activitiesLoading) {
      activitiesLoading = import("./activities").then(({ ActivityController }) => {
        const ctrl = new ActivityController({
          sendNote: (text) => net.sendRoomAction("note", { text }),
          sendScore: (value) => net.sendRoomAction("score", { value }),
          sendCounter: () => net.sendRoomAction("counter"),
          floatAway: () => net.sendToy({ k: "aloof", x: player.x, y: player.y, a: Aloof.Cup }),
          sayBubble: (text) => {
            player.chatText = text;
            player.chatUntil = performance.now() + 5000;
            net.sendChat(text);
          },
          grantSpeedBoost: (durationMs, label) => {
            boostUntil = performance.now() + durationMs;
            boostLabel = label;
            persistPlayerState(true);
          },
          openThesisOffice: () => void openThesis(),
        });
        ctrl.jukebox.onStateChange = (playing) => {
          hud.setMusicDucked(playing);
          music?.setDucked(playing || document.hidden);
        };
        activities = ctrl;
        if (activeInterior) ctrl.setRoomState(activeRoomState);
        return ctrl;
      });
    }
    activitiesLoading.catch(() => { activitiesLoading = null; });
    return activitiesLoading;
  }

  const announce = (text: string) => {
    player.chatText = text;
    player.chatUntil = performance.now() + 6000;
    net.sendChat(text);
  };

  function ensureIncident(): Promise<IncidentDesk> {
    incidentLoading ??= import("./incident").then(({ IncidentDesk: Desk }) => {
      incident = new Desk({
        skins,
        pois: config.pois,
        mySkin: () => Math.max(0, mySkinIdx),
        toast: showSysToast,
        announce,
        onResult: (r) => mischief?.note(r),
        duel: (card, onWin) => void ensureThesis().then((office) => office.duel(card, onWin)).catch(thesisClosed),
        onClose: () => { lastModalDismissAt = performance.now(); },
      });
      dialogue.extraOptions.unshift((id) => incident!.question(id));
      return incident;
    });
    incidentLoading.catch(() => { incidentLoading = null; });
    return incidentLoading;
  }
  document.getElementById("incident-btn")?.addEventListener("click", () => {
    player.path.length = 0;
    void ensureIncident().then((desk) => desk.open()).catch(() => showSysToast("🕵 The case file is missing (could not load). Try again in a moment.", 4200));
  });

  /** The office has just accepted one. */
  let passed = false;
  function ensureThesis(): Promise<ThesisOffice> {
    thesisLoading ??= import("./thesis").then(({ ThesisOffice: Office }) => (thesis = new Office({
      skins,
      author: () => ({ name: myName || "Anonymous", skin: Math.max(0, mySkinIdx) }),
      announce,
      onResult: (r) => {
        mischief?.note(r);
        passed ||= r === "thesis";
      },
      onClose: () => {
        lastModalDismissAt = performance.now();
        if (passed) toys.celebrate();
        passed = false;
      },
    })));
    thesisLoading.catch(() => { thesisLoading = null; });
    return thesisLoading;
  }
  const thesisClosed = () => showSysToast("📜 The Thesis Office is closed (could not load). Try again in a moment.", 4200);
  async function openThesis(link?: string): Promise<void> {
    try {
      const office = await ensureThesis();
      player.path.length = 0;
      if (!office.open(link)) showSysToast("📜 That thesis link is damaged. Ask its author for a fresh copy.", 4200);
    } catch {
      thesisClosed();
    }
  }
  /** Something from somebody: a spell card, a lap, a letter. The hash is dropped so a refresh returns to campus. */
  const takeLink = () => {
    const parts = new URLSearchParams(location.hash.slice(1));
    const [thesis, lap, crane, jar] = (["thesis", "lap", "crane", "jar"] satisfies LinkKind[]).map((k) => parts.get(k));
    if (!thesis && !lap && !crane && !jar) return;
    try { history.replaceState(history.state, "", location.pathname + location.search); } catch {}
    if (thesis) void openThesis(thesis);
    else if (lap) riding.challenged(lap);
    else if (crane) toys.outings.deliver("crane", crane);
    else if (jar) toys.outings.deliver("past", jar);
  };
  window.addEventListener("hashchange", takeLink);
  document.addEventListener("visibilitychange", () => music?.setDucked(document.hidden || (activities?.jukebox.mode ?? 0) !== 0));

  // Pre-warm interior renderer + props atlas + interiors + activities right after world atlas finishes
  let interiorPrewarmScheduled = false;
  onWorldAtlasDone = () => {
    if (interiorPrewarmScheduled) return;
    interiorPrewarmScheduled = true;
    const run = () => {
      void ensureInteriors();
      void renderer.ensureInteriorRendererReady(sprites);
      void ensureActivities().catch(() => {});
      void import("./mischief").then(({ Mischief: M }) => {
        const faces = new Map<string, HTMLImageElement>();
        const face = () => {
          const path = skins[Math.max(0, mySkinIdx)]?.sprite ?? "characters/reimu.png";
          let img = faces.get(path);
          if (!img) {
            img = new Image();
            img.src = appUrl(`content/sprites/${path}`);
            faces.set(path, img);
          }
          return img;
        };
        mischief = new M({
          pois: config.pois,
          name: () => myName || "Anonymous",
          sprite: face,
          say: (id, speaker, text, options) => {
            player.path.length = 0;
            dialogue.openAs(id, speaker, text, options);
          },
          print: (picture, story) => cameraMode.printEdition(picture, story),
          boost: (ms, label) => {
            boostUntil = performance.now() + ms;
            boostLabel = label;
          },
          announce,
        });
        face();
        dialogue.extraOptions.push((id) => mischief!.question(id));
      }).catch(() => {});
      void ensureIncident().then((desk) => {
        // Give a newcomer time to look around first
        if (desk.untouched) window.setTimeout(() => { if (desk.untouched && !isAnyUiBusy()) showSysToast(`🕵 This week's incident: ${desk.title}. The case file is in your Handbook.`, 5200); }, 14_000);
      }).catch(() => {});
    };
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
      .requestIdleCallback;
    if (typeof ric === "function") {
      ric(run, { timeout: 1200 });
    } else {
      window.setTimeout(run, 400);
    }
  };

  // Mobile D-pad: dismiss dialogue or simple info popups immediately so players never feel stuck;
  // for interactive mini-game/form modals, shake + haptic so the reason movement is paused is obvious.
  player.bindDpad((dx, dy) => {
    if (hud.isModalOpen || minimap?.isExpanded || easterEggs.isModalOpen() || isBatch3ModalOpen()) return;
    if (mySitting) {
      standUp(true, { dx, dy });
    }
    if (dialogue.isOpen) {
      activeBenchDialogueEntity = null;
      dialogue.close();
      pendingStation = null;
    } else if (activities?.isSimpleCard) {
      activities.close();
      pendingStation = null;
    } else if (activities?.isOpen) {
      activities.shake();
    }
  });

  /** Optimistically show an interior zone (enter, stairs, hatch); holds fade until renderer/atlas/art-pack are ready. */
  function switchInterior(def: InteriorDef, x: number, y: number, dir: Dir, turn: Step | null = null): void {
    const now = { id: def.id, done: goInside(def, x, y, dir, turn).catch(() => {}).finally(() => { if (entering === now) entering = null; }) };
    entering = now;
  }

  /** Everything a room needs, painted while the curtain is down. False if we have gone somewhere else meanwhile. */
  async function roomReady(def: InteriorDef, gen: number): Promise<boolean> {
    await Promise.all([
      renderer.ensureInteriorRendererReady(sprites),
      ensureActivities().catch(() => null),
      def.art ? loadArtPack(def.art).catch(() => null) : null,
    ]);
    if (gen === enteringRoomGen && renderer.unpainted(def)) {
      await new Promise((r) => setTimeout(r, 34));
      if (gen === enteringRoomGen) renderer.paintRoom(def);
    }
    return gen === enteringRoomGen;
  }

  async function goInside(def: InteriorDef, x: number, y: number, dir: Dir, turn: Step | null): Promise<void> {
    const gen = ++enteringRoomGen;
    mood.curtain = misty(def) || misty(activeInterior) ? "#a3bdb6" : "#0c0a09";
    renderer.holdFade();
    if (mySitting) standUp(true);
    if (myVehicle !== 0) {
      myVehicle = 0;
      hud.setVehicle(0);
    }
    activeBenchDialogueEntity = null;
    clearOmikujiTimer();
    dialogue.close();
    activities?.close();
    easterEggs.closeModal();
    closeBatch3Modals();
    passport.clearTrail();
    minimap?.close();
    if (editor?.enabled) editor.setEnabled(false);

    try {
      if (!(await roomReady(def, gen))) return;

      activeInterior = def;
      activeInteriorGrid = new TownGrid(buildInteriorWorldData(def));
      activeRoomState = cloneActivityState(def.initialActivity);
      pendingStation = null;
      nearbyStation = null;
      nearbyPortal = null;
      portalCooldownUntil = performance.now() + 700;
      player.snapTo(x, y, dir);
      const px = activeInteriorGrid.tileToPixel(x, y);
      renderer.snapCamera(px.x, px.y);
      hud.setInBuilding(true);
      wander(def, turn);
      activities?.setRoomState(activeRoomState);
      setAmbientPreset(def.ambient);
      persistPlayerState(true);
    } finally {
      if (gen === enteringRoomGen) renderer.releaseFade();
    }
  }

  function enterBuilding(def: InteriorDef, door?: InteriorDoor): void {
    if (standstill) return;
    // Nobody is carried over a threshold
    if (riding.towed) riding.letGo();
    if (!activeInterior) {
      returnOutdoorPos = { x: Math.round(player.x), y: Math.round(player.y) };
    }
    switchInterior(
      def,
      door ? door.spawnX : def.spawn.x,
      door ? door.spawnY : def.spawn.y,
      door ? ((door.dir & 3) as Dir) : Dir.Up
    );
    net.sendEnter(def.buildingId, def.id, door?.id);
    buzz("selection");
  }

  // ── Rooms that are not rooms ──

  let lost: LostWoods | null = null;
  const misty = (def: InteriorDef | null) => def?.ambient === "bamboo";

  function wander(def: InteriorDef, turn: Step | null): void {
    mood.day = campusLife.day;
    if (lost) return lost.arrive(def, turn);
    if (clearingOf(def.id) < 0 && def.id !== CORRIDOR) return;
    void import("./lost").then((m) => {
      lost ??= new m.LostWoods({ room: () => activeInterior, toast: (t, ms) => showNotice(t, ms), leave: () => exitBuilding(), dialogue: (who, text, options) => dialogue.open(who, text, options), me: player, loop, sliding: () => Boolean(toys.room?.footing()), out: () => {
        const way = activeInterior?.portals?.find((p) => p.id === "out");
        if (way) usePortal(way);
      } });
      if (activeInterior === def) lost.arrive(def, turn);
    }).catch(() => {});
  }

  /** Back by a few doors, in the middle of a stride. */
  function loop(): void {
    player.shift(-PERIOD);
    renderer.shiftCamera(-PERIOD * 32);
    net.sendPortal("loop", CORRIDOR);
  }

  /** Stairs / hatches between zones, or side exits straight to an outdoor tile. */
  function usePortal(portal: InteriorPortal): void {
    if (!activeInterior || performance.now() < portalCooldownUntil) return;
    if (portal.to === MOON && !moonIsIn(net.getBusClockSec(performance.now()))) {
      portalCooldownUntil = performance.now() + 9000;
      showNotice("The pond is very clear, and has nothing in it. The moon comes in at dusk.", 3600);
      return;
    }
    if (activeInterior.id === "eientei_clinic" && portal.id === "back" && !localStorage.getItem("rtu.eientei")) {
      portalCooldownUntil = performance.now() + 2000;
      showNotice("Bolted from the other side. It is for patients who came through the bamboo, on foot.", 3600);
      return;
    }
    if (portal.to === GARDEN) localStorage.setItem("rtu.eientei", "1");
    portalCooldownUntil = performance.now() + 700;
    if (portal.to === "outside") {
      returnOutdoorPos = { x: portal.toX, y: portal.toY };
      exitBuilding(portal.id);
      return;
    }
    // In the bamboo it depends on the day where that leads
    const turn = stray(activeInterior.id, portal.id, mood.day);
    const def = getInteriorById(turn?.room ?? portal.to);
    if (!def) return;
    lost?.went(portal.id);
    switchInterior(def, turn?.x ?? portal.toX, turn?.y ?? portal.toY, (portal.dir & 3) as Dir, turn);
    net.sendPortal(portal.id, def.id);
    playSfx("transit");
    buzz("selection");
  }

  function exitBuilding(viaPortalId?: string): void {
    if (!activeInterior) return;
    enteringRoomGen++;
    const def = activeInterior;
    activeBenchDialogueEntity = null;
    clearOmikujiTimer();
    dialogue.close();
    activities?.close();
    easterEggs.closeModal();
    closeBatch3Modals();
    activities?.jukebox.stop();
    activeInterior = null;
    activeInteriorGrid = null;
    activeRoomState = null;
    pendingStation = null;
    nearbyStation = null;
    if (mySitting) {
      mySitting = false;
      seatedEntityId = null;
      hud.setSitting(false);
    }
    // Some buildings are not where we went in
    const strayed = houseOf(def.buildingId) >= 0 && Math.hypot(returnOutdoorPos.x - def.returnDoor.x, returnOutdoorPos.y - def.returnDoor.y) >= 7;
    const dest = !strayed && grid.isWalkable(returnOutdoorPos.x, returnOutdoorPos.y)
      ? returnOutdoorPos
      : def.returnDoor;
    player.snapTo(dest.x, dest.y, Dir.Down);
    const px = grid.tileToPixel(dest.x, dest.y);
    renderer.snapCamera(px.x, px.y);
    renderer.triggerFade();
    hud.setInBuilding(false);
    activities?.setRoomState(null);
    setAmbientPreset(null);
    persistPlayerState(true);
    if (viaPortalId) net.sendPortal(viaPortalId, "outside");
    else net.sendExit();
    buzz("light");
  }

  function interactWithStation(st: InteriorStation): void {
    if (!activeInterior) return;
    pendingStation = null;
    player.path.length = 0;
    player.dir = vecToDir(st.x - player.x, st.y - player.y, player.dir);
    if (st.kind === "tewi") {
      lost?.tewi();
      return;
    }
    if (st.kind === "tty") {
      try {
        localStorage.setItem("rtu.tty", "1");
      } catch {}
      toys.outings.open("tty");
      return;
    }
    if (st.kind === "plaque" && st.facts && st.facts.length > 0) {
      dialogue.openLandmark(st.id, `${st.icon} ${st.label}`, st.facts);
    } else {
      const room = activeInterior;
      void ensureActivities().then((ctrl) => {
        if (activeInterior?.id === room.id) {
          ctrl.openStation(room, st, activeRoomState);
        }
      });
    }
  }

  function interactWith(target: PendingInteract): void {
    if (halted && !activeInterior && target.kind === "npc") {
      player.engagedTarget = null;
      showSysToast(`${target.entity.name} does not answer. Not so much as a blink.`, 2600);
      return;
    }
    if (!activeInterior && target.kind === "world" && getInteriorForBuilding(target.entity.id)) {
      enterBuilding(getInteriorForBuilding(target.entity.id)!);
      return;
    }
    if (target.kind === "world" && isBenchEntity(target.entity)) {
      // Indoor seats (benches, reading chairs) sit directly; outdoor benches open their plaque with a sit option
      if (activeInterior) {
        sitOnEntity(target.entity);
        return;
      }
      const ent = target.entity;
      const isCafe = Boolean(ent.sprite?.includes("cafe_table"));
      const preset = ent.interact ?? (ent.interactPreset ? config.interactPresets?.[ent.interactPreset] : undefined);
      const speaker = preset?.speaker ?? (isCafe ? "Sidewalk Café Table" : "Park Bench");
      const facts =
        preset?.facts && preset.facts.length > 0
          ? preset.facts
          : ["A quiet Gensokyo cedar bench overlooking Misty Lake."];
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(ent.x - player.x, ent.y - player.y, player.dir);
      const seatOpt = mySitting && seatedEntityId === ent.id
        ? { prompt: "🚶 Stand up", answer: "", onSelect: () => { activeBenchDialogueEntity = null; standUp(); } }
        : { prompt: isCafe ? "☕ Pull up a chair & sit" : "🪑 Sit down on bench", answer: "", onSelect: () => { activeBenchDialogueEntity = null; sitOnEntity(ent); } };
      activeBenchDialogueEntity = ent;
      dialogue.openLandmark(ent.id, speaker, facts, [seatOpt]);
      return;
    }
    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("touhou_bus_stop")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const here = busSystem.findStopNear(target.entity.x, target.entity.y);
      const b0 = busSystem.buses[0]!;
      const b1 = busSystem.buses[1]!;
      const eta0 = busSystem.getEtaToStop(b0, here);
      const eta1 = busSystem.getEtaToStop(b1, here);
      const nearestIdx = eta0 <= eta1 ? 0 : 1;
      const nearestBus = busSystem.buses[nearestIdx]!;

      // Count live Touhou NPC commuters currently aboard each bus!
      let riders0 = 0;
      let riders1 = 0;
      for (const e of net.entities.values()) {
        if (e.isNpc && e.sitting && !e.moving) {
          if ((e.vehicle & 2) !== 0) riders1++;
          else riders0++;
        }
      }

      const boardAtStop = (destStopId: string | null) => {
        if (mySitting) standUp(false);
        if (myVehicle !== 0) setVehicle(0, false);
        busSystem.boardBus(nearestIdx, destStopId);
        passport.award("bus_rider");
      };

      const stopOpts = BUS_STOPS.filter((s) => s.id !== here.id).map((dest) => ({
        prompt: `🚏 Ride to ${dest.name} (auto-exit)`,
        answer: "",
        onSelect: () => boardAtStop(dest.id),
      }));

      dialogue.open(
        `🚌 Campus Loop Bus — ${here.name}`,
        `Live ETAs here: ${b0.code} (${eta0 === 0 ? "BOARDING!" : `${eta0}s`}${riders0 > 0 ? ` · ${riders0} aboard` : ""}) · ` +
          `${b1.code} (${eta1 === 0 ? "BOARDING!" : `${eta1}s`}${riders1 > 0 ? ` · ${riders1} aboard` : ""}). ` +
          `Hop on ${nearestBus.code} or pick an auto-exit stop:`,
        [
          {
            prompt: `⚡ Catch ${nearestBus.code} Now (Free Scenic Loop!)`,
            answer: "",
            onSelect: () => boardAtStop(null),
          },
          ...stopOpts,
        ]
      );
      return;
    }
    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("boat_pier")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      if (mySitting) standUp(false);
      if (myVehicle !== 0) setVehicle(0, false);
      if (transport.startBoat(target.entity.x, target.entity.y, tilemap ? tilemap.getData() : null, grid)) {
        passport.award("lake_rower");
      }
      return;
    }
    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("kappa_catapult")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      if (mySitting) standUp(false);
      if (myVehicle !== 0) setVehicle(0, false);
      const heft = toys.sizeOf(0, performance.now());
      transport.reach = heft < 0.8 ? 52 : heft > 1.3 ? 16 : 34;
      transport.startCatapultAim(target.entity.x, target.entity.y, grid);
      return;
    }
    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("kappa_cable_tower")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      // Match all aerial cable car lines serving this physical tower (supports multi-line Interchange Hubs!)
      const servings = findCableLinesAtTower(target.entity.x, target.entity.y);
      const clockSec = net.getBusClockSec(performance.now());
      const isInterchange = servings.length > 1;
      const stationTitle = servings[0]?.station.name ?? "Kappa Cable Car Deck";

      // Count live Touhou NPCs currently soaring on each line
      const ridersPerLine = [0, 0, 0, 0];
      for (const e of net.entities.values()) {
        if (e.isNpc && e.sitting && e.moving) {
          const li = e.vehicle & 3;
          ridersPerLine[li] = (ridersPerLine[li] ?? 0) + 1;
        }
      }

      const destOpts = servings.flatMap(({ line, station }) =>
        line.stations
          .filter((s) => s.id !== station.id)
          .map((dest) => ({
            prompt: isInterchange
              ? `🚠 [${line.shortName}] Ride to ${dest.name}`
              : `🚠 Ride to ${dest.name}`,
            answer: "",
            onSelect: () => {
              if (mySitting) standUp(false);
              if (myVehicle !== 0) setVehicle(0, false);
              transport.startCableCarRide(station, dest);
              passport.award("cable_flyer");
            },
          }))
      );

      const statusBits = servings.map(({ line, station }) => {
        const eta = Math.round(getCableEtaToStation(clockSec, line.index, station.id));
        const riders = ridersPerLine[line.index] ?? 0;
        return `${line.shortName} (${eta === 0 ? "BOARDING!" : `next ${eta}s`}${riders > 0 ? ` · ${riders} flying` : ""})`;
      });

      dialogue.open(
        isInterchange ? `🚠 Interchange Hub — ${stationTitle}` : `🚠 ${servings[0]?.line.name ?? "Kappa Cable Car"}`,
        `${isInterchange ? "Multi-line aerial transfer deck! " : `Currently at ${stationTitle}. `}Live cabins: ${statusBits.join(" · ")}. Pick a destination:`,
        [
          ...destOpts,
          {
            prompt: "ℹ️ About Kappa Aerial Cable Cars",
            answer: config.interactPresets?.kappa_cable_tower?.facts?.[1] ?? "Powered 100% by Genbu Ravine hydro-turbines!",
          },
        ]
      );
      return;
    }
    if (!activeInterior && target.kind === "world" && toys.interact(target.entity.interactPreset, performance.now())) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      return;
    }
    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("yukari_gap_rift")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      let here = YUKARI_GAPS[0]!;
      let bestD = Infinity;
      for (const g of YUKARI_GAPS) {
        const d = Math.hypot(g.x - target.entity.x, g.y - target.entity.y);
        if (d < bestD) { bestD = d; here = g; }
      }
      const warpOpts = YUKARI_GAPS.filter((g) => g.id !== here.id).map((dest) => ({
        prompt: `🌀 Step through Gap → ${dest.name}`,
        answer: "",
        onSelect: () => {
          if (mySitting) standUp(false);
          if (myVehicle !== 0) setVehicle(0, false);
          transport.startGapWarp(player.x, player.y, dest, performance.now());
        },
      }));
      dialogue.open(
        "🌀 Yukari's Floating Boundary Gap",
        `A crimson-ribboned rift blinks curiously at you (${here.name}). Step inside?`,
        [
          ...warpOpts,
          {
            prompt: "👀 Inspect the blinking golden eye",
            answer: config.interactPresets?.yukari_gap_rift?.facts?.[0] ?? "Yes, it really did just blink at you.",
          },
        ]
      );
      return;
    }
    if (
      !activeInterior &&
      target.kind === "world" &&
      (target.entity.interactPreset === "bluebike" ||
        target.entity.sprite?.includes("bluebike") ||
        target.entity.sprite?.includes("marisa_broom_rack"))
    ) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const infoFacts = config.interactPresets?.marisa_broom_rack?.facts ?? [
        "Designated parking rail for flying brooms, Kappa scooters, and Hakurei Yin-Yang Hover-Orbs!",
      ];
      const opts = [
        ...RIDES.slice(1).map((r, i) => ({
          prompt: myVehicle === i + 1 ? `Keep the ${r.name.toLowerCase()}` : `${r.name}: ${r.pitch}`,
          answer: "",
          onSelect: () => setVehicle((i + 1) as VehicleKind, true),
        })),
        ...(myVehicle !== 0
          ? [
              {
                prompt: "Park it and walk",
                answer: "",
                onSelect: () => setVehicle(0, true),
              },
            ]
          : []),
        {
          prompt: "Read the notice on the rack",
          answer: infoFacts[Math.floor(Math.random() * infoFacts.length)],
        },
      ];
      dialogue.open(
        "Ride rack",
        HANDS ? "They all handle differently. The Handbook changes ride, the button at the top parks it, and the red one does whatever the ride does best." : "They all handle differently. B changes ride, R parks it, and Space does whatever the ride does best.",
        opts
      );
      return;
    }

    // --- Things on the campus that answer to E ---
    const sayOutdoorBubble = (text: string) => {
      player.chatText = text;
      player.chatUntil = performance.now() + 4800;
      net.sendChat(text);
    };
    const showBannerToast = (text: string, durationMs = 2800) => showNotice(text, durationMs);
    const grantOutdoorBoost = (durationMs: number, label: string) => {
      boostUntil = performance.now() + durationMs;
      boostLabel = label;
      persistPlayerState(true);
    };

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("hakurei_onsen")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.hakurei_onsen?.facts ?? [
        "Steaming geothermal rotemburo bath fed by the subterranean spring behind Hakurei Shrine!",
      ];
      dialogue.open(
        "♨ Hakurei Rear Hot Spring (博麗神社裏温泉)",
        "Warm turquoise geothermal steam curls beneath the cherry blossoms. A red sake saucer drifts gently on the surface.",
        [
          {
            prompt: mySitting && seatedEntityId === target.entity.id
              ? "🚶 Step out of the Hot Spring"
              : "♨ Get in",
            answer: "",
            onSelect: () => {
              if (mySitting && seatedEntityId === target.entity.id) {
                standUp();
                return;
              }
              sitOnEntity(target.entity);
              playSfx("splash");
              grantOutdoorBoost(35000, "♨ Onsen Glow");
              sayOutdoorBubble("♨ Aah~ Warm Gensokyo spring water!");
              showBannerToast("♨ Hakurei Onsen. WASD or E to get out.", 3200);
            },
          },
          {
            prompt: "🍶 Sip Suika's Floating Sake Cup",
            answer: "",
            onSelect: () => {
              playSfx("chat");
              sayOutdoorBubble("🍶 Kampai! Somehow the saucer never tips over~");
              showBannerToast("🍶 Ibuki Gourd Reserve — Suika cheers from the shrine veranda!", 2800);
            },
          },
          {
            prompt: "ℹ️ About Hakurei Rear Hot Spring",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("sunflower_arbor")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.sunflower_arbor?.facts ?? [
        "Sunlit white-lattice pergola draped in golden sunflowers overlooking Genbu Stream.",
      ];
      dialogue.open(
        "🌻 Yuuka's Garden of the Sun Arbor (太陽の畑)",
        "Golden sunflowers sway gently in the breeze beside Yuuka Kazami's crimson parasol and brass watering can.",
        [
          {
            prompt: mySitting && seatedEntityId === target.entity.id
              ? "🚶 Stand up from Arbor Bench"
              : "🪑 Rest on the Sunflower Arbor Bench",
            answer: "",
            onSelect: () => {
              if (mySitting && seatedEntityId === target.entity.id) {
                standUp();
                return;
              }
              sitOnEntity(target.entity);
              sayOutdoorBubble("🌻 Peaceful shade under the sunflowers~");
              showBannerToast("🌻 Resting in Yuuka's Garden of the Sun! (WASD/E to stand)", 2800);
            },
          },
          {
            prompt: "🌻 Water the sunflowers",
            answer: "",
            onSelect: () => {
              playSfx("splash");
              grantOutdoorBoost(30000, "🌻 Sunlit Grace");
              sayOutdoorBubble("🌻 Fresh water for the Garden of the Sun!");
              showBannerToast("🌻 The sunflowers glow brighter! Yuuka nods approvingly from afar.", 3000);
            },
          },
          {
            prompt: "ℹ️ About Garden of the Sun",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("festival_yagura")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.festival_yagura?.facts ?? [
        "Festive red-and-white draped wooden Bon-Odori drum tower in Human Village Square!",
      ];
      dialogue.open(
        "🥁 Human Village Festival Yagura (人里盆踊りやぐら)",
        "Crimson chochin lanterns sway above the grand cedar Taiko drum. Wooden bachi drumsticks rest ready on the stand!",
        [
          {
            prompt: "🥁 Strike the Grand Taiko Drum! (ドンッ!)",
            answer: "",
            onSelect: () => {
              playSfx("taiko");
              setTimeout(() => playSfx("taiko"), 220);
              sayOutdoorBubble("🥁 DON! DON! Gensokyo Bon-Odori!");
              showBannerToast("🥁 Thunderous Taiko rhythm echoes across the Human Village! (Raiko approves!)", 3200);
            },
          },
          {
            prompt: "ℹ️ About the Village Festival Yagura",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("kingyo_stall")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.kingyo_stall?.facts ?? [
        "Summer festival goldfish scooping stall brimming with darting crimson ryukin!",
      ];
      dialogue.open(
        "🐟 Summer Festival Kingyo-Sukui (金魚すくい屋台)",
        "Sparkling cyan water ripples with darting crimson ryukin and shimmering golden koi. Pick up a delicate paper poi?",
        [
          {
            prompt: "🐟 Dip Paper Poi & Scoop a Goldfish!",
            answer: "",
            onSelect: () => {
              playSfx("splash");
              const rolls = [
                { msg: "🐟 Caught a Scarlet Ryukin Goldfish! (+100 Festival Luck)", bub: "🐟 Got a Scarlet Ryukin!" },
                { msg: "✨ Jackpot! Scooped a Shimmering Golden Koi — Mystia cheers!", bub: "✨ Golden Koi!! Lucky~" },
                { msg: "🐟 Caught a cute Midnight Demekin Goldfish!", bub: "🐟 Cute little Demekin!" },
                { msg: "💦 Oops! The wet paper poi tore — Cirno giggles from Misty Lake!", bub: "💦 Ah, the paper poi tore!" },
              ];
              const pick = rolls[Math.floor(Math.random() * rolls.length)]!;
              sayOutdoorBubble(pick.bub);
              showBannerToast(pick.msg, 3000);
            },
          },
          {
            prompt: "ℹ️ About Kingyo-Sukui Stall",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("fishing_deck")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.fishing_deck?.facts ?? [
        "Weathered cedar angling pier facing the Floating Vermilion Torii in Misty Lake.",
      ];
      dialogue.open(
        "🎣 Misty Lake Angling Pier (霧の湖・釣り桟橋)",
        `The Floating Vermilion Torii shimmers across Misty Lake. Bamboo poles sit ready (${fishing.getCaughtCount()}/${GENSOKYO_CATCHES.length} Catchdex logged).`,
        [
          {
            prompt: "🎣 Cast Line & Fish Misty Lake! (Interactive Mini-Game)",
            answer: "",
            onSelect: () => fishing.open("Misty Lake Angling Pier", false),
          },
          {
            prompt: `📖 View Gensokyo Catchdex (${fishing.getCaughtCount()}/${GENSOKYO_CATCHES.length})`,
            answer: "",
            onSelect: () => fishing.open("Misty Lake Angling Pier", true),
          },
          {
            prompt: "ℹ️ About Misty Lake Angling Pier",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("autumn_bonfire")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.autumn_bonfire?.facts ?? [
        "Crackling maple-leaf firepit tended by the Aki sisters along Youkai Mountain ridge.",
      ];
      dialogue.open(
        "🍠 Aki Sisters' Autumn Bonfire (焼き芋焚き火)",
        "Sweet roasted aroma drifts through the crimson maple leaves. Foil-wrapped yaki-imo glow warmly in the embers!",
        [
          {
            prompt: "🍠 Take a sweet potato",
            answer: "",
            onSelect: () => {
              playSfx("chat");
              grantOutdoorBoost(30000, "🍠 Autumn Warmth");
              sayOutdoorBubble("🍠 Hot roasted sweet potato — hofuhofu!");
              showBannerToast("🍠 Too hot to hold, and gone in four bites.", 3000);
            },
          },
          {
            prompt: "The big one at the very bottom",
            answer: "",
            onSelect: () => net.sendToy({ k: "spud", x: player.x, y: player.y }),
          },
          {
            prompt: "ℹ️ About Aki Sisters' Bonfire",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("witch_cauldron")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.witch_cauldron?.facts ?? [
        "Cast-iron Forest of Magic cauldron simmering with luminous emerald potion.",
      ];
      dialogue.open(
        "🧪 Forest of Magic Witch Cauldron (魔女の釜)",
        "Glowing emerald bubbles pop softly above violet arcane flames. A wooden ladle leans temptingly against the rim.",
        [
          {
            prompt: "🧪 Give the Emerald Potion a Daring Stir!",
            answer: "",
            onSelect: () => {
              playSfx("gap");
              const outcomes = [
                { boost: true, msg: "✨ It tastes like a clear night. Your feet feel light.", bub: "✨ Starlight sparkles everywhere, ze!" },
                { boost: false, msg: "🍄 Poof! Mild eyebrow levitation — Eientei Complaint #MED-05!", bub: "🍄 Whoa, my eyebrows floated?!" },
                { boost: false, msg: "🌈 Violet mushroom confetti bursts safely over the glade!", bub: "🌈 Glowing Forest of Magic sparks!" },
                { boost: true, msg: "⚡ That was broom polish. Your feet feel light.", bub: "⚡ Smells like ozone & starlight!" },
              ];
              const o = outcomes[Math.floor(Math.random() * outcomes.length)]!;
              if (o.boost) grantOutdoorBoost(25000, "🧪 Arcane Pep");
              sayOutdoorBubble(o.bub);
              showBannerToast(o.msg, 3000);
            },
          },
          {
            prompt: "ℹ️ About the Witch Cauldron",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("outside_vending")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.outside_vending?.facts ?? [
        "Retro Japanese beverage machine that drifted clean through the Hakurei Barrier.",
      ];
      const drinks = [
        { label: "🧊 Cirno's Frozen Ramune", boost: "🧊 9% Ramune", dur: 30000, bub: "🧊 Brain-freeze refreshing! (9/9)" },
        { label: "🍵 Hourai Cold Brew", boost: "🍵 Hourai Brew", dur: 35000, bub: "🍵 Smooth lunar cold brew~" },
        { label: "🥒 Kappa Cucumber Soda", boost: "🥒 Kappa Soda", dur: 30000, bub: "🥒 Crisp cucumber fizz!" },
        { label: "🫖 Scarlet Iced Darjeeling", boost: "🫖 Darjeeling", dur: 30000, bub: "🫖 Sakuya-grade iced tea~" },
      ];
      const dispense = (d: (typeof drinks)[number]) => {
        playSfx("cablecar");
        grantOutdoorBoost(d.dur, d.boost);
        sayOutdoorBubble(d.bub);
        showBannerToast(`🥤 CLUNK! Dispensed ${d.boost} from the Outside-World Vending Machine!`, 3000);
      };
      dialogue.open(
        "🥤 Drifted Outside-World Vending Machine (外界の自販機)",
        "Glowing glass panels hum softly beneath a Hakurei ofuda seal. All buttons are mysteriously free — pick a chilled drink:",
        [
          ...drinks.map((d) => ({ prompt: d.label, answer: "", onSelect: () => dispense(d) })),
          {
            prompt: "🎲 Mystery Button (Surprise Barrier Drop!)",
            answer: "",
            onSelect: () => dispense(drinks[Math.floor(Math.random() * drinks.length)]!),
          },
          {
            prompt: "ℹ️ About this Vending Machine",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    // --- Landmarks that do something (`easter_eggs.ts`) ---
    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("scarlet_clock_tower")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.scarlet_clock_tower?.facts ?? [
        "Gothic lakeside clock tower kept to the millisecond by Head Maid Sakuya Izayoi.",
      ];
      dialogue.open(
        "⏱ Scarlet Devil Clock Tower Pavilion",
        "The golden hands tick with eerie precision. A silver pocket watch glints softly on the stone sill...",
        [
          {
            prompt: '⏱ Stop Time! (Illusion World "The World" · 3.5s)',
            answer: "",
            onSelect: () => {
              easterEggs.triggerTimeStop(target.entity.x, target.entity.y, performance.now());
              passport.award("landmark_secret");
            },
          },
          {
            prompt: "ℹ️ About the Scarlet Clock Tower",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("myouren_bell_pavilion")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.myouren_bell_pavilion?.facts ?? [
        "Ancient bronze Bonsho bell central to Incident Case TU-IR-142.",
      ];
      dialogue.open(
        "🔔 Myouren Temple Bell Pavilion (梵鐘 · Case TU-IR-142)",
        "A heavy cedar striker hangs poised beside the oxidized-bronze Bonshō bell. Pull the braided rope?",
        [
          {
            prompt: "🔔 Strike the Bronze Bell! (ゴーン!)",
            answer: "",
            onSelect: () => {
              net.sendToy({ k: "bell", x: player.x, y: player.y });
            },
          },
          {
            prompt: "ℹ️ About Incident Case TU-IR-142",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("hisoutensoku_statue")) {
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      if (riding.giant?.pull(config.interactPresets?.hisoutensoku_statue?.facts ?? [], performance.now())) {
        buzz("light");
        net.sendToy({ k: "giant", x: player.x, y: player.y });
        passport.award("landmark_secret");
      }
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("donation_box")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.donation_box?.facts ?? [
        "Hakurei Donation & Repair Box — drop a 5-yen coin for Gensokyo luck!",
      ];
      const openOmikujiMenu = () => {
        const fortune = easterEggs.drawHakureiOmikuji(
          player.x,
          player.y,
          target.entity.x,
          target.entity.y,
          performance.now(),
          grid
        );
        passport.award("landmark_secret");
        mischief?.note("coin");
        // Display the drawn Omikuji Fortune Slip cleanly after the coin lands (strictly guarded against room switches/modals!)
        clearOmikujiTimer();
        omikujiTimer = window.setTimeout(() => {
          omikujiTimer = null;
          if (
            activeInterior ||
            dialogue.isOpen ||
            activities?.isOpen ||
            easterEggs.isModalOpen() ||
            isBatch3ModalOpen() ||
            hud.isModalOpen ||
            minimap?.isExpanded ||
            editor?.enabled ||
            transport.isActive() ||
            busSystem.isRiding() ||
            Math.hypot(player.x - target.entity.x, player.y - target.entity.y) > 3.5
          ) {
            return;
          }
          dialogue.open(
            `🎋 Hakurei Omikuji · ${fortune.rank}`,
            `${fortune.title} — ${fortune.message} (${fortune.auraLabel} active for 45s!)`,
            [
              {
                prompt: "🪙 Toss Another 5-Yen Coin (Reroll Fortune!)",
                answer: "",
                onSelect: () => openOmikujiMenu(),
              },
            ]
          );
        }, 420);
      };
      dialogue.open(
        "🪙 Hakurei Donation Box & Omikuji (おみくじ)",
        `A weathered cedar donation box beside Hakurei Shrine. Toss a lucky 5-yen coin to draw a Touhou Omikuji slip?${mischief && mischief.donated > 0 ? ` (You have given **${mischief.donated} yen** so far. It remembers.)` : ""}`,
        [
          {
            prompt: "🪙 Toss 5-Yen Coin & Draw Omikuji Fortune!",
            answer: "",
            onSelect: () => openOmikujiMenu(),
          },
          {
            prompt: "ℹ️ About Hakurei Donation Box",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }

    if (!activeInterior && target.kind === "world" && target.entity.sprite?.includes("eientei_mortar")) {
      buzz("selection");
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
      player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
      const facts = config.interactPresets?.eientei_mortar?.facts ?? [
        "Carved wooden usu mortar overflowing with freshly pounded lunar mochi!",
      ];
      dialogue.open(
        "🍡 Eientei Lunar Mochi Mortar (月兎の餅つき)",
        "Freshly steamed lunar rice sits warm inside the wooden usu mortar. Pick up a wooden mallet and pound in rhythm?",
        [
          {
            prompt: "🔨 Play Lunar Mochi-Pounding Rhythm Game! (ぺったん!)",
            answer: "",
            onSelect: () => easterEggs.openMochiGame(target.entity.x, target.entity.y, grid),
          },
          {
            prompt: "ℹ️ About Lunar Rabbit Mochi",
            answer: facts[Math.floor(Math.random() * facts.length)]!,
          },
        ]
      );
      return;
    }
    playSfx(target.kind === "world" ? "transit" : "talk");
    dispatchInteraction(target, {
      player,
      dialogue,
      net,
      getGrid: () => grid,
      getConfig: () => config,
      getWorldEntities: () => worldEntities,
      getContentHashes: () => contentHashes,
    });
  }

  const hud = new HudController({
    sessionId,
    audioSrc: config.audio ? appUrl(`content/${config.audio}`) : "",
    cardMode: isCardMode,
    getToken: () => authToken,
    getChannel: () => myChannel,
    onMusicChange: (on) => {
      setAmbientEnabled(on);
      if (!config.audio) {
        musicWanted = on;
        if (!on) activities?.jukebox.stop();
        void import("./campus_music").then(({ CampusMusic: Score, districtBlend }) => {
          music ??= Score.create();
          followMusic = (x, y) => music?.follow(districtBlend(config.districts ?? [], x, y), campusLife.minute, Boolean(activeInterior), Boolean(thesis?.isFighting));
          musicFollowAt = 0;
          music?.setEnabled(musicWanted);
        }).catch(() => showSysToast("🎼 The band could not be found (failed to load).", 3200));
      }
    },
    onRideCycleClick: () => {
      if (activeInterior || transport.isActive() || busSystem.isRiding()) return;
      const next = nextRide();
      setVehicle(next, true);
    },
    onTokenChange: (tok) => {
      authToken = tok;
      safeLocalSet("regame.tok", tok);
    },
    getName: () => myName,
    getSkinIdx: () => mySkinIdx,
    getSkinName: (i) => config.playableSkins[i]?.name ?? "Default",
    onNameChange: (name) => {
      myName = name;
      safeLocalSet("regame.name", name);
      net.updateMeta(myName, lookIdx());
    },
    onSkinChange: (idx) => {
      mySkinIdx = idx;
      safeLocalSet("regame.skin", String(idx));
      net.updateMeta(myName, lookIdx());
    },
    onChat: (text) => {
      if (!net.sendChat(text)) {
        showSysToast("Nobody can hear you just now. It is still in the box.", 3200);
        return false;
      }
      player.chatText = text;
      player.chatUntil = performance.now() + Math.min(9500, 5000 + text.length * 45);
      return true;
    },
    onTalkPromptClick: () => {
      if (dialogue.isOpen || activities?.isOpen || easterEggs.isModalOpen() || isBatch3ModalOpen()) return;
      if (!activeInterior && busSystem.isRiding()) busSystem.onKeyDown("e", grid);
      else if (!activeInterior && transport.isActive()) transport.onKeyDown(transport.mode === "catapult_aim" ? "Escape" : "e", grid, performance.now());
      else act();
    },
    onExitBuildingClick: () => exitBuilding(),
    onDismountClick: () => setVehicle(0, true),
    onStandClick: () => standUp(),
    onDisconnectForHandoff: () => net.disconnect(),
  });

  function ensureMinimap(toggle = false): Promise<MinimapController> {
    if (minimap) {
      if (toggle) minimap.toggleOpen();
      return Promise.resolve(minimap);
    }
    if (!minimapLoading) {
      minimapLoading = import("./minimap").then(({ MinimapController }) => {
        const mm = new MinimapController({
          getGrid: () => grid,
          getTileData: () => tilemap?.getData() ?? null,
          getBuildings: () => buildingList,
          getObjects: () => objectList,
          getConfig: () => config,
          getEntities: () => net.entities,
          getPlayer: () => player,
          getOutdoorPos: () =>
            activeInterior
              ? returnOutdoorPos
              : (transport.getCameraTarget() ?? busSystem.getCameraTarget() ?? player),
          getBuses: () => busSystem.buses,
          getClockSec: () => net.getBusClockSec(performance.now()),
          getMyId: () => net.myId,
          isIndoors: () => Boolean(activeInterior),
          onWalkTo: (dest) => {
            if (activeInterior || transport.isActive() || busSystem.isRiding()) return false;
            if (mySitting) standUp(true);
            const startX = Math.round(player.toX);
            const startY = Math.round(player.toY);
            const path =
              grid.findPath(startX, startY, dest.x, dest.y, net.myId, true, grid.width * grid.height) ??
              grid.findPath(startX, startY, dest.x, dest.y, net.myId, false, grid.width * grid.height);
            if (path && path.length > 0) {
              player.setPath(path);
              player.pending = null;
              player.engagedTarget = null;
              player.clickRing = { x: dest.x, y: dest.y, ok: true, until: performance.now() + 900 };
              return true;
            }
            return startX === dest.x && startY === dest.y;
          },
        });
        minimap = mm;
        return mm;
      });
    }
    minimapLoading.catch(() => {
      minimapLoading = null;
      if (toggle) showSysToast("The map did not arrive. Try it again.", 2800);
    });
    return minimapLoading.then((mm) => {
      if (toggle) mm.toggleOpen();
      return mm;
    });
  }
  const openMap = (): void => {
    if (activeInterior) showSysToast("The map stops at the door.", 2200);
    else void ensureMinimap(true).catch(() => {});
  };
  document.getElementById("map-btn")?.addEventListener("click", () => {
    openMap();
  });

  if (activeInterior) {
    void renderer.ensureInteriorRendererReady(sprites);
    void ensureActivities().catch(() => {});
    hud.setInBuilding(true);
  } else if (myVehicle !== 0) {
    hud.setVehicle(myVehicle);
  }

  let hasConnectedOnce = false;
  const net = new NetClient(
    myName,
    mySkinIdx,
    sessionId,
    {
      getSpawnHint: () => {
        if (!hasSavedSpawn && !hasConnectedOnce) return null;
        return {
          roomId: activeInterior?.id ?? "outside",
          x: mySitting ? Math.round(seatReturnPos.x) : Math.round(player.x),
          y: mySitting ? Math.round(seatReturnPos.y) : Math.round(player.y),
          dir: player.dir,
          returnX: activeInterior ? Math.round(returnOutdoorPos.x) : undefined,
          returnY: activeInterior ? Math.round(returnOutdoorPos.y) : undefined,
        };
      },
      onWelcome: (_id, name, skinIdx, x, y, spectating, hashes) => {
        contentHashes = hashes;
        sprites.setHashes(hashes);
        renderer.setInteriorHashes(hashes);
        if (!myName) myName = name;
        if (!Number.isFinite(mySkinIdx) || mySkinIdx < 0) {
          mySkinIdx = skinIdx % config.playableSkins.length;
        }
        // Only adopt server's random default spawn for first-time visitors without a restored position
        if (!hasSavedSpawn && !hasConnectedOnce && grid.isWalkable(Math.round(x), Math.round(y))) {
          player.snapTo(Math.round(x), Math.round(y));
          const px = grid.tileToPixel(player.x, player.y);
          renderer.snapCamera(px.x, px.y);
        }
        hasConnectedOnce = true;
        // The room will say again whatever is still true
        toys.outings.forget();
        setValue(hud.nameBtn, spectating ? "Spectating" : myName);
        setValue(hud.skinBtn, skins[mySkinIdx]?.name ?? "Reimu");
      },
      onStatus: (c, h, r, n) => hud.setStatus(c, h, r, n),
      // The early socket replays what it has heard before there are any toys
      onToy: (ev) => queueMicrotask(() => toys.onEvent(ev, performance.now())),
      getViewTiles: () => renderer.viewTiles(grid.tileSize),
      onChannel: (ch) => {
        myChannel = ch;
        hud.setChannel(ch);
        safeSessionSet("regame.ch", String(ch));
      },
      onCorrect: (x, y, dir) => {
        if (mySitting) {
          mySitting = false;
          seatedEntityId = null;
          hud.setSitting(false);
        }
        player.correctTo(x, y, dir);
        buzz("warning");
      },
      onRoom: (roomId, x, y, activity) => {
        if (roomId === "outside") {
          enteringRoomGen++;
          const roomChanged = activeInterior !== null;
          if (roomChanged) {
            activeBenchDialogueEntity = null;
            clearOmikujiTimer();
            dialogue.close();
            activities?.close();
            easterEggs.closeModal();
            closeBatch3Modals();
            passport.clearTrail();
            activities?.jukebox.stop();
            pendingStation = null;
            nearbyStation = null;
          }
          activeInterior = null;
          activeInteriorGrid = null;
          activeRoomState = null;
          hud.setInBuilding(false);
          activities?.setRoomState(null);
          setAmbientPreset(null);
          if (roomChanged || Math.hypot(player.x - x, player.y - y) > 1.25) {
            player.snapTo(x, y, roomChanged ? Dir.Down : player.dir);
            const px = grid.tileToPixel(player.x, player.y);
            renderer.snapCamera(px.x, px.y);
          }
          if (roomChanged) renderer.triggerFade();
          else renderer.releaseFade();
          persistPlayerState(true);
        } else {
          const def = getInteriorById(roomId);
          if (!def) return;
          // Our own steps through this door come first: they know which way we turned
          const mine = entering?.id === def.id ? entering.done : null;
          const needsRoomSwitch = !mine && activeInterior?.id !== def.id;
          const gen = needsRoomSwitch ? ++enteringRoomGen : enteringRoomGen;
          if (needsRoomSwitch) renderer.holdFade();
          void Promise.resolve(mine)
            .then(() => roomReady(def, gen))
            .then((ready) => {
              if (!ready) return;
              const roomChanged = activeInterior?.id !== def.id;
              if (roomChanged) {
                if (mySitting) standUp(true);
                activeBenchDialogueEntity = null;
                clearOmikujiTimer();
                dialogue.close();
                activities?.close();
                easterEggs.closeModal();
                closeBatch3Modals();
                passport.clearTrail();
                activities?.jukebox.stop();
                if (editor?.enabled) editor.setEnabled(false);
                pendingStation = null;
                nearbyStation = null;
                activeInterior = def;
                activeInteriorGrid = new TownGrid(buildInteriorWorldData(def));
                setAmbientPreset(def.ambient);
                wander(def, null);
                if (myVehicle !== 0) {
                  myVehicle = 0;
                  hud.setVehicle(0);
                }
                minimap?.close();
              }
              activeRoomState = activity ?? cloneActivityState(def.initialActivity);
              hud.setInBuilding(true);
              activities?.setRoomState(activeRoomState);
              if (roomChanged || Math.hypot(player.x - x, player.y - y) > 1.25) {
                player.snapTo(x, y, roomChanged ? Dir.Up : player.dir);
                const px = activeInteriorGrid!.tileToPixel(player.x, player.y);
                renderer.snapCamera(px.x, px.y);
              }
              persistPlayerState(true);
            })
            .finally(() => {
              if (needsRoomSwitch && gen === enteringRoomGen) renderer.releaseFade();
            });
        }
      },
      onRoomState: (roomId, activity) => {
        if (activeInterior && activeInterior.id === roomId) {
          activeRoomState = activity;
          activities?.setRoomState(activity);
        }
      },
      onPatch: async (version, changed, hashes) => {
        contentHashes = hashes;
        sprites.setHashes(hashes);
        renderer.setInteriorHashes(hashes);
        let needRebuild = false;
        const tasks: Promise<void>[] = [];
        for (const rel of changed) {
          const h = hashes[rel] ?? String(version);
          if (rel === "world/interiors.json") {
            tasks.push(refreshInteriors(h));
          } else if (rel === "world/entities.json") {
            if (!editor?.isBusy) {
              tasks.push(
                fetch(appUrl(`content/world/entities.json?h=${h}`))
                  .then((r) => r.json())
                  .then((d) => {
                    worldEntities = d;
                    needRebuild = true;
                  })
              );
            }
          } else if (rel === "world/walkable.json") {
            if (!editor?.isBusy) {
              tasks.push(
                fetch(appUrl(`content/world/walkable.json?h=${h}`))
                  .then((r) => r.json())
                  .then((d) => {
                    walkableData = d;
                    grid = new TownGrid(walkableData);
                    needRebuild = true;
                  })
              );
            }
          } else if (rel === "world/tiles.json") {
            if (!editor?.isBusy) {
              tasks.push(
                fetch(appUrl(`content/world/tiles.json?h=${h}`))
                  .then((r) => r.json() as Promise<TileMapData>)
                  .then((td) => {
                    if (tilemap) tilemap.setData(td);
                  })
              );
            }
          } else if (rel === "world/tileset.png") {
            tasks.push(
              loadImage(appUrl(`content/world/tileset.png?h=${h}`)).then((tsImg) => {
                if (tilemap) tilemap.setTileset(tsImg);
              })
            );
          } else if (rel === "config.json") {
            tasks.push(
              fetch(appUrl(`content/config.json?h=${h}`))
                .then((r) => r.json() as Promise<TownConfig>)
                .then((nextCfg) => {
                  config = nextCfg;
                })
            );
          } else if (rel === "world/ground.png") {
            tasks.push(
              loadImage(appUrl(`content/world/ground.png?h=${h}`)).then((img) => {
                groundImg = img;
              })
            );
          } else if (rel.startsWith("sprites/")) {
            sprites.invalidate(rel.slice("sprites/".length));
          } else if (rel.startsWith("interiors/")) {
            renderer.invalidateInteriorImage(rel);
          } else if (rel.startsWith("dialogues/")) {
            dialogue.invalidate(rel.slice("dialogues/".length));
          }
        }
        // Use allSettled so a single failed asset never prevents rebuilding loaded world JSONs
        if (tasks.length > 0) await Promise.allSettled(tasks);
        if (needRebuild) rebuildWorldIndex();
        editor?.setInfo(`Live-patched v${version} (${changed.length} file${changed.length === 1 ? "" : "s"})`);
      },
    },
    config.tuning?.fallbackHosts ?? [],
    myChannel
  );
  net.kit = cleanKit(Number(localStorage.getItem("rtu.kit") ?? 0));
  setMyKit(net.kit);
  net.setLocalBoot({ config, walkable: walkableData, entities: worldEntities, hashes: contentHashes });
  if (myChannel > 0) hud.setChannel(myChannel);
  if (arrival?.liveInteriors) void refreshInteriors(contentHashes["world/interiors.json"]);
  if (!isCardMode) net.connect();

  // Keep the server-side AOI window matched to the viewport (debounced; NetClient drops no-op changes)
  let viewResizeTimer: ReturnType<typeof setTimeout> | null = null;
  window.addEventListener("resize", () => {
    if (viewResizeTimer !== null) clearTimeout(viewResizeTimer);
    viewResizeTimer = setTimeout(() => {
      viewResizeTimer = null;
      const v = renderer.viewTiles(grid.tileSize);
      net.sendView(v.w, v.h);
    }, 300);
  });

  // Global keyboard & pointer wiring
  // Spawn-style gesture-law guard: prevent accidental pinch-zoom / Ctrl+wheel browser zoom on the game surface
  const gestureOpts: AddEventListenerOptions = { capture: true, passive: false };
  const blockZoom = (ev: Event) => {
    if (ev.cancelable) ev.preventDefault();
  };
  window.addEventListener("touchstart", (ev) => { if (ev.touches.length > 1) blockZoom(ev); }, gestureOpts);
  window.addEventListener("touchmove", (ev) => { if (ev.touches.length > 1) blockZoom(ev); }, gestureOpts);
  window.addEventListener("gesturestart", blockZoom, gestureOpts);
  window.addEventListener("gesturechange", blockZoom, gestureOpts);
  window.addEventListener("gestureend", blockZoom, gestureOpts);
  window.addEventListener("wheel", (ev) => { if (ev.ctrlKey) blockZoom(ev); }, gestureOpts);

  let lastModalDismissAt = 0;
  const handbook = new Handbook(config.playableSkins, () => mySkinIdx, (idx) => hud.setSkin(idx));
  window.addEventListener("keydown", (e) => {
    if (hud.isModalOpen) {
      if (e.key === "Escape") {
        hud.closeModals();
        lastModalDismissAt = performance.now();
        e.preventDefault();
      }
      return;
    }
    if (easterEggs.isModalOpen() || isBatch3ModalOpen()) return;
    // What belongs to the browser, and what belongs to the button that has the focus
    if ((e.metaKey || e.ctrlKey || e.altKey) && !editor?.enabled) return;
    if (e.key === "Tab" || /^F([4-9]|1\d?)$/.test(e.key)) return;
    if ((e.key === "Enter" || e.key === " ") && document.activeElement?.matches("button:focus-visible, a:focus-visible, select, summary")) return;
    const actWasOpen = Boolean(activities?.isOpen);
    const actRes = activities ? activities.handleKey(e) : "none";
    if (actRes === "handled") {
      if (actWasOpen && !activities?.isOpen) lastModalDismissAt = performance.now();
      e.preventDefault();
      return;
    }
    if (actRes === "passthrough") return;
    if (!activeInterior) {
      if (editor) {
        if (editor.handleKey(e)) { e.preventDefault(); return; }
      } else if (e.key === "F2") {
        e.preventDefault();
        void ensureEditor(true);
        return;
      }
    }
    if (e.key === "F3") { renderer.togglePerf(); e.preventDefault(); return; }
    if (document.activeElement === hud.chatInput) return;
    if (!dialogue.isOpen && !editor?.enabled && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if (e.key === "i" || e.key === "I") {
        if (!e.repeat) triggerWeatherCycle();
        e.preventDefault();
        return;
      }
      if (e.key === "h" || e.key === "H") {
        if (!e.repeat) handbook.toggle();
        e.preventDefault();
        return;
      }
      if (e.key === "Escape" && handbook.isOpen) {
        handbook.close();
        e.preventDefault();
        return;
      }
      if (e.code === "Backquote" && !e.shiftKey) {
        if (!e.repeat) {
          player.clearInput();
          terminal();
        }
        e.preventDefault();
        return;
      }
      if (e.key === "l" || e.key === "L") {
        if (!e.repeat) television();
        e.preventDefault();
        return;
      }
      if (e.key === "t" || e.key === "T") {
        if (!e.repeat) openTimetable();
        e.preventDefault();
        return;
      }
      if (e.key === "p" || e.key === "P") {
        if (!e.repeat) {
          minimap?.setExpanded(false);
          cameraMode.openViewfinder();
        }
        e.preventDefault();
        return;
      }
      if (e.key === "v" || e.key === "V") {
        if (!e.repeat) {
          if (e.shiftKey && renderer.is3DActive()) {
            renderer.cycleCameraPreset();
          } else {
            renderer.toggleMode();
          }
        }
        e.preventDefault();
        return;
      }
      if (!activeInterior && renderer.is3DActive()) {
        if (e.key === "q" || e.key === "Q") {
          renderer.rotateCamera(-Math.PI / 10);
          e.preventDefault();
          return;
        }
        if (e.key === "c" || e.key === "C") {
          renderer.rotateCamera(Math.PI / 10);
          e.preventDefault();
          return;
        }
        if (e.key === "0") {
          renderer.resetCamera();
          e.preventDefault();
          return;
        }
      }
    }
    if (e.key === "Enter" && !dialogue.isOpen && transport.mode !== "catapult_aim") { hud.chatInput.focus(); e.preventDefault(); return; }
    if (!activeInterior && busSystem.isRiding()) {
      if (busSystem.onKeyDown(e.key, grid)) {
        e.preventDefault();
        return;
      }
    }
    // Some things cannot wait until we have landed
    if (e.key.toLowerCase() === "x" && !e.shiftKey && !e.repeat && !dialogue.isOpen && toys.outings.urgent()) {
      toys.use(performance.now());
      e.preventDefault();
      return;
    }
    if (!activeInterior && transport.isActive()) {
      if (transport.onKeyDown(e.key, grid, performance.now())) {
        e.preventDefault();
        return;
      }
    }
    if (dialogue.isOpen) {
      if (activeBenchDialogueEntity && (e.key === "e" || e.key === "E")) {
        const benchEnt = activeBenchDialogueEntity;
        activeBenchDialogueEntity = null;
        dialogue.close();
        if (mySitting && seatedEntityId === benchEnt.id) standUp();
        else sitOnEntity(benchEnt);
        e.preventDefault();
        return;
      }
      const dlgRes = dialogue.handleKey(e.key);
      if (!dialogue.isOpen) {
        activeBenchDialogueEntity = null;
        lastModalDismissAt = performance.now();
      }
      if (dlgRes === "handled") { e.preventDefault(); return; }
      // "dismiss_and_move": dialogue closed on movement key — fall through so player walks immediately
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape") {
      if (minimap?.isExpanded) { minimap.setExpanded(false); lastModalDismissAt = performance.now(); e.preventDefault(); return; }
      if (mySitting) { standUp(); e.preventDefault(); return; }
      if (player.engagedTarget) { player.engagedTarget = null; e.preventDefault(); return; }
      if (activeInterior && performance.now() - lastModalDismissAt > 800) { exitBuilding(); e.preventDefault(); return; }
    }
    if (e.key === "m" || e.key === "M") { openMap(); e.preventDefault(); return; }
    if (e.key === "g" || e.key === "G") {
      if (!e.repeat) {
        if (e.shiftKey) triggerSpellStyleCycle();
        else triggerSpellCast();
      }
      e.preventDefault();
      return;
    }
    if ((e.key === "b" || e.key === "B") && !activeInterior) {
      setVehicle(nextRide(e.shiftKey ? -1 : 1), true);
      e.preventDefault();
      return;
    }
    if ((e.key === "r" || e.key === "R") && myVehicle !== 0 && !activeInterior) {
      setVehicle(0, true);
      e.preventDefault();
      return;
    }
    if ((e.key === "n" || e.key === "N") && myVehicle !== 0 && !activeInterior) {
      if (!e.repeat) riding.horn(performance.now());
      e.preventDefault();
      return;
    }
    if (e.key === " " && riding.towed && !activeInterior) {
      if (!e.repeat) riding.cheer(performance.now());
      e.preventDefault();
      return;
    }
    if (e.key === " " && player.ride !== 0) {
      player.trickHeld = true;
      e.preventDefault();
      return;
    }
    if (e.key === "x" || e.key === "X") {
      if (e.shiftKey) toys.letGo();
      else if (!e.repeat) toys.use(performance.now());
      e.preventDefault();
      return;
    }
    if (e.key === "e" || e.key === "E") {
      if (act()) { e.preventDefault(); return; }
    }
    if (mySitting) {
      const lower = e.key.toLowerCase();
      let dirVec: { dx: number; dy: number } | null = null;
      if (lower === "w" || e.key === "ArrowUp") dirVec = { dx: 0, dy: 1 };
      else if (lower === "s" || e.key === "ArrowDown") dirVec = { dx: 0, dy: -1 };
      else if (lower === "a" || e.key === "ArrowLeft") dirVec = { dx: -1, dy: 0 };
      else if (lower === "d" || e.key === "ArrowRight") dirVec = { dx: 1, dy: 0 };
      if (dirVec) {
        standUp(true, dirVec);
        e.preventDefault();
        return;
      }
    }
    if (player.onKeyDown(e.key)) { pendingStation = null; e.preventDefault(); }
  });
  // A button that has been clicked gives the keyboard back
  window.addEventListener("click", (e) => {
    const at = document.activeElement;
    if (e.detail > 0 && at instanceof HTMLButtonElement && !at.closest('[aria-modal="true"]')) at.blur();
  });
  window.addEventListener("keyup", (e) => {
    transport.onKeyUp(e.key);
    if (e.key === " ") player.trickHeld = false;
    player.onKeyUp(e.key);
  });
  window.addEventListener("blur", () => player.clearInput());

  let pointerDownPos: Vec2 | null = null;
  let editorConsumedDown = false;
  let orbitPointerId: number | null = null;
  let orbitLastX = 0;
  let orbitLastY = 0;
  let orbitMoved = false;

  const onCanvasPointerDown = (e: PointerEvent) => {
    if (renderer.is3DActive() && (e.button === 2 || e.button === 1 || (e.button === 0 && e.shiftKey))) {
      orbitPointerId = e.pointerId;
      orbitLastX = e.clientX;
      orbitLastY = e.clientY;
      orbitMoved = false;
      pointerDownPos = null;
      try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch {}
      return;
    }
    // The press that closed the handbook is not also a walk
    pointerDownPos = handbook.closedAt === e.timeStamp ? null : { x: e.clientX, y: e.clientY };
    if (document.activeElement === hud.chatInput) hud.chatInput.blur();
    // Capture keyboard focus inside cross-origin X.com Player Card iframes so WASD/Arrows don't scroll the host timeline
    try {
      window.focus();
      (e.currentTarget as HTMLElement).focus({ preventScroll: true });
    } catch {}
    if (!activeInterior && editor && !renderer.is3DActive()) {
      const wpx = renderer.screenToWorldPx(e.clientX, e.clientY);
      editorConsumedDown = editor.onPointerDown(wpx, grid.pixelToTile(wpx.x, wpx.y), e.shiftKey);
    } else {
      editorConsumedDown = false;
    }
  };
  const onCanvasPointerMove = (e: PointerEvent) => {
    if (orbitPointerId !== null && e.pointerId === orbitPointerId) {
      const dx = e.clientX - orbitLastX;
      const dy = e.clientY - orbitLastY;
      orbitLastX = e.clientX;
      orbitLastY = e.clientY;
      if (Math.abs(dx) + Math.abs(dy) > 1) orbitMoved = true;
      renderer.rotateCamera(-dx * 0.0075);
      renderer.tiltCamera(dy * 0.0055);
      return;
    }
    if (!activeInterior && transport.mode === "catapult_aim") {
      const wpx = renderer.screenToWorldPx(e.clientX, e.clientY);
      const t = grid.pixelToTile(wpx.x, wpx.y);
      transport.aimAtWorldTile(t.x, t.y, grid);
      return;
    }
    if (!activeInterior && editor?.enabled) {
      const wpx = renderer.screenToWorldPx(e.clientX, e.clientY);
      editor.onPointerMove(wpx, grid.pixelToTile(wpx.x, wpx.y));
    }
  };
  canvas.addEventListener("pointerdown", onCanvasPointerDown);
  canvas.addEventListener("pointermove", onCanvasPointerMove);
  const finishEditorOrClick = (e: PointerEvent) => {
    if (orbitPointerId !== null && e.pointerId === orbitPointerId) {
      orbitPointerId = null;
      if (!orbitMoved && e.button === 1) renderer.resetCamera();
      return;
    }
    if (!activeInterior && transport.mode === "catapult_aim") {
      pointerDownPos = null;
      const wpx = renderer.screenToWorldPx(e.clientX, e.clientY);
      const t = grid.pixelToTile(wpx.x, wpx.y);
      transport.aimAtWorldTile(t.x, t.y, grid);
      transport.fireCatapult(grid, performance.now());
      return;
    }
    if (!activeInterior && transport.mode === "boat") {
      pointerDownPos = null;
      const wpx = renderer.screenToWorldPx(e.clientX, e.clientY);
      const t = grid.pixelToTile(wpx.x, wpx.y);
      transport.steerBoatTo(t.x, t.y);
      return;
    }
    if (!activeInterior && (transport.isActive() || busSystem.isRiding())) {
      pointerDownPos = null;
      return;
    }
    const consumed = (!activeInterior && (editor?.onPointerUp() ?? false)) || editorConsumedDown;
    editorConsumedDown = false;
    if (consumed) { pointerDownPos = null; return; }
    if (!pointerDownPos) return;
    const drag = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    pointerDownPos = null;
    if (drag > 14 || (!activeInterior && editor?.enabled && e.shiftKey)) return;

    // Clicking/tapping outside modals on the canvas dismisses them cleanly
    if (minimap?.isExpanded) {
      minimap.setExpanded(false);
      buzz("light");
      return;
    }
    if (hud.isModalOpen) {
      hud.closeModals();
      buzz("light");
      return;
    }
    if (easterEggs.isModalOpen() || isBatch3ModalOpen()) return;
    if (activities?.isOpen) {
      const wasSimple = activities.isSimpleCard;
      activities.close();
      buzz("light");
      if (wasSimple) {
        if (mySitting) standUp(false);
        pendingStation = null;
        const curGrid = activeGrid();
        player.walkToTile(renderer.screenToTile(e.clientX, e.clientY, curGrid), curGrid, net.myId);
      }
      return;
    }
    if (dialogue.isOpen) {
      activeBenchDialogueEntity = null;
      dialogue.close();
      if (mySitting) standUp(false);
      pendingStation = null;
      buzz("light");
      const curGrid = activeGrid();
      player.walkToTile(renderer.screenToTile(e.clientX, e.clientY, curGrid), curGrid, net.myId);
      return;
    }
    // Our feet are not our own
    if (!activeInterior && (riding.towed || toys.holdsStill())) return;

    const curGrid = activeGrid();
    const clickedTile = renderer.screenToTile(e.clientX, e.clientY, curGrid);
    if (mySitting) {
      const clickedSameBench =
        seatedEntityId !== null &&
        Math.hypot(clickedTile.x - player.x, clickedTile.y - player.y) <= 1.0;
      standUp(false);
      if (clickedSameBench) return;
    }
    if (activeInterior) {
      for (const st of activeInterior.stations) {
        if (Math.hypot(clickedTile.x - st.x, clickedTile.y - st.y) <= 1.1) {
          if (Math.hypot(player.x - st.x, player.y - st.y) <= 1.65) {
            interactWithStation(st);
            return;
          }
          const app = curGrid.findApproachCell(Math.round(player.toX), Math.round(player.toY), st.x, st.y, net.myId);
          if (app) {
            const p = curGrid.findPath(Math.round(player.toX), Math.round(player.toY), app.x, app.y, net.myId, true);
            if (p) {
              player.setPath(p);
              pendingStation = st;
              player.clickRing = { x: app.x, y: app.y, ok: true, until: performance.now() + 450 };
              buzz("light");
              return;
            }
          }
        }
      }
      pendingStation = null;
      player.handleTileClick(clickedTile, curGrid, net.myId, net.npcs, interiorEntities(activeInterior), interactWith);
      return;
    }
    const target = renderer.is3DActive() ? clickedTile : clickThroughPerch(clickedTile, net.npcs.values(), spriteOfSkin);
    player.handleTileClick(target, grid, net.myId, net.npcs, interactables, interactWith);
  };
  canvas.addEventListener("pointerup", finishEditorOrClick);
  const onCanvasPointerCancel = () => {
    orbitPointerId = null;
    editor?.onPointerUp();
    editorConsumedDown = false;
    pointerDownPos = null;
  };
  canvas.addEventListener("pointercancel", onCanvasPointerCancel);
  if (renderer.canvas3D) {
    const c3d = renderer.canvas3D;
    c3d.addEventListener("pointerdown", onCanvasPointerDown);
    c3d.addEventListener("pointermove", onCanvasPointerMove);
    c3d.addEventListener("pointerup", finishEditorOrClick);
    c3d.addEventListener("pointercancel", onCanvasPointerCancel);
    c3d.addEventListener("contextmenu", (e) => e.preventDefault());
    c3d.addEventListener(
      "wheel",
      (e) => {
        if (!renderer.is3DActive()) return;
        e.preventDefault();
        renderer.zoomCamera(e.deltaY * 0.012);
      },
      { passive: false }
    );
  }

  // Fixed 60 Hz local sim accumulator decoupled from display refresh (net TX stays independently throttled at 15 Hz)
  const FIXED_DT = 1 / 60;
  let simAccum = 0;
  let prev = performance.now();

  const handleWakeup = () => {
    prev = performance.now();
    simAccum = 0;
    net.onWakeup();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      player.clearInput();
      persistPlayerState(true);
    }
    else handleWakeup();
  });
  window.addEventListener("pagehide", () => persistPlayerState(true));
  window.addEventListener("pageshow", (ev) => {
    if (ev.persisted && !document.hidden) handleWakeup();
  });
  document.addEventListener("resume", () => {
    if (!document.hidden) handleWakeup();
  });
  // Spawn-style `page-hidden-clock` OS lid-sleep drift detector (Date.now() vs performance.now())
  let lastWallNow = Date.now();
  let lastPerfNow = performance.now();
  window.setInterval(() => {
    const wall = Date.now();
    const perf = performance.now();
    const drift = (wall - lastWallNow) - (perf - lastPerfNow);
    lastWallNow = wall;
    lastPerfNow = perf;
    if (Math.abs(drift) >= 1500 && !document.hidden) handleWakeup();
  }, 1000);

  function detectDistrict(tx: number, ty: number): string {
    if (config.districts && config.districts.length > 0) {
      for (const d of config.districts) {
        if (tx >= d.x1 && tx <= d.x2 && ty >= d.y1 && ty <= d.y2) return d.name;
      }
    }
    if (ty >= -2 && ty <= 2) {
      if (tx >= -2 && tx <= 2) return "Vermilion Shrine Bridge · Misty Lake";
      return "Misty Lake";
    }
    if (ty === 3 || ty === -3) return "Misty Lake Promenade";
    if (ty > 3) return tx < 0 ? "Misty Lake & Scarlet Quarter" : "Youkai Mountain & Boundary Quad";
    return tx >= 0 ? "Hakurei Shrine & History Quarter" : "Bamboo Forest & Eientei Campus";
  }

  /** Dean Keine at her outdoor post, if she is within sight. */
  function keineNpc(): { x: number; y: number } | null {
    for (const e of net.npcs.values()) if (e.name === "Dean Keine") return e;
    return null;
  }

  const profiler = new FrameTimeProfiler();
  const watchdog = new SlowFrameWatchdog();
  let watchFrames = 0;
  let watchAt = performance.now();

  // Reusable render option object (zero per-frame object allocations at 60-120 Hz)
  let toySlip: HTMLElement | null = null;
  const toyBtn = document.getElementById("toy-btn") as HTMLButtonElement;
  const lookIdx = () => (toys.look >= 0 ? DISGUISE_BASE + toys.look : mySkinIdx);
  /** Whatever is in the middle of the screen, as a print. */
  const snap = (title: string, line: string, wide = 1): void => showPhoto(title, line, (ctx, w, h) => {
    const c = renderer.getActiveCanvas();
    const k = Math.min((devicePixelRatio || 1) * wide, c.width / w, c.height / h);
    const [sw, sh] = [w * k, h * k];
    const [sx, sy] = [(c.width - sw) / 2, (c.height - sh) / 2];
    if (!renderer.captureActiveFrame(ctx, sx, sy, sw, sh, 0, 0, w, h)) ctx.drawImage(c, sx, sy, sw, sh, 0, 0, w, h);
  });
  const toys: ToyBox = new ToyBox({
    grid,
    me: player,
    transport,
    skins,
    entities: () => net.entities,
    clockSec: (at) => net.getBusClockSec(at),
    free: () => Boolean(net.myId) && !activeInterior && !dialogue.isOpen && !isAnyUiBusy() && !transport.isActive() && !busSystem.isRiding() && !mySitting && !editor?.enabled,
    carried: () => transport.isActive() || busSystem.isRiding() || toys.outings.afloat(),
    onFoot: () => myVehicle === 0 && !mySitting && !busSystem.isRiding(),
    settle: () => {
      if (mySitting) standUp(true);
      if (myVehicle !== 0) setVehicle(0, false);
      player.path.length = 0;
      player.pending = null;
      player.engagedTarget = null;
    },
    send: (ask) => net.sendToy(ask),
    wear: () => net.updateMeta(myName, lookIdx()),
    toast: showSysToast,
    say: (text, ms = 3000) => {
      player.chatText = text;
      player.chatUntil = performance.now() + ms;
    },
    dialogue: (speaker, text, options) => dialogue.open(speaker, text, options),
    fireworks: (x, y, style) => spellFx.burst(x, y, grid, style),
    shake: (px, ms) => {
      transport.shakeMag = px;
      transport.shakeUntil = performance.now() + ms;
    },
    blind: (on) => document.body.classList.toggle("eyes-shut", on),
    slip: (text, alarm) => {
      if (!toySlip) {
        toySlip = document.createElement("div");
        toySlip.className = "ride-slip";
        document.body.appendChild(toySlip);
      }
      toySlip.style.display = text ? "block" : "none";
      toySlip.innerHTML = "";
      const b = document.createElement("b");
      b.textContent = text;
      if (alarm) b.className = "no";
      toySlip.append(b);
    },
    button: (label, toy, ready) => {
      toyBtn.classList.toggle("on", label !== null);
      toyBtn.classList.toggle("toy", toy);
      toyBtn.classList.toggle("wait", !ready);
      if (label) toyBtn.firstChild!.textContent = label;
    },
    mySkin: () => Math.max(0, toys.skinOf(0, mySkinIdx)),
    myName: () => myName,
    isFree: (x, y) => (grid.isWalkable(x, y) || toys.ice(x, y)) && !grid.isTaken(x, y, net.myId),
    stopTime: () => easterEggs.triggerTimeStop(player.x, player.y - 1.87, performance.now()),
    hurry: (ms, label) => {
      boostUntil = Math.max(boostUntil, performance.now() + ms);
      boostLabel = label;
    },
    thing: () => {
      let best: string | null = null;
      let bestD = 5;
      for (const e of worldEntities) {
        const d = Math.hypot(e.x - player.x, e.y - player.y);
        const name = e.interactPreset ? config.interactPresets?.[e.interactPreset]?.speaker : undefined;
        if (name && d < bestD) {
          bestD = d;
          best = name.replace(/\s*[(\uff08].*$/, "");
        }
      }
      return best;
    },
    clockText: () => formatCampusTime(campusLife.minute),
    myId: () => net.myId,
    minute: () => campusLife.minute,
    day: () => campusLife.day,
    tileCode: (x, y) => {
      const data = tilemap?.getData();
      return data ? getTileCode(data, x, y) : "N";
    },
    intent: () => player.intent(),
    away: (benches, jizo) => {
      const ids = new Set<string>();
      const gone = [...benches.map((i) => BENCHES[i]!), ...jizo.map((i) => JIZO[i]!)];
      for (const e of worldEntities) if ((isBenchEntity(e) || e.interactPreset === "stone_jizo_statue") && gone.some((p) => p.x === e.x && p.y === e.y)) ids.add(e.id);
      if (ids.size === away.size && [...ids].every((id) => away.has(id))) return;
      away = ids;
      rearranged();
    },
    vanish: (who, ids) => {
      if (ids) unmade.set(who, ids);
      else if (!unmade.delete(who)) return;
      rearranged();
    },
    house: (i, at) => {
      const { id } = HOUSES[i]!, was = houses.at[i]!;
      if (!houses.up[i]) grid.cover(plot(was.x, was.y), false);
      houses.up[i] = !at;
      if (at) {
        houses.at[i] = { x: at.x, y: at.y };
        grid.cover(plot(at.x, at.y), true);
        const e = worldEntities.find((t) => t.id === id);
        if (e) Object.assign(e, { x: at.x, y: at.y });
        moveDoor(id, doorstep(at));
        afoot.delete(id);
      } else afoot.add(id);
      rearranged();
    },
    houses: () => houses,
    enter: (i) => {
      const def = getInteriorForBuilding(HOUSES[i]!.id);
      if (def && !activeInterior) enterBuilding(def);
    },
    still: (on) => void (standstill = on),
    halt: (on) => void (halted = on),
    hush: (on) => {
      const quiet = on || (activities?.jukebox.mode ?? 0) !== 0;
      hud.setMusicDucked(quiet);
      music?.setDucked(quiet || document.hidden);
    },
    elsewhere: (x, y) => {
      const at = grid.isWalkable(x, y) ? { x, y } : grid.findNearestWalkable(x, y, 2);
      if (!at) return false;
      player.snapTo(at.x, at.y);
      net.sendTransport("gap", at.x, at.y);
      return true;
    },
    deep: () => renderer.is3DActive(),
    sky: (minute) => void (skyMinute = minute),
    things: () => worldEntities,
    buses: () => busSystem.buses,
    onBus: () => busSystem.ridingBusIdx,
    soak: (why) => riding.overboard(why),
    room: () => activeInterior?.id ?? "outside",
    shove: (dx, dy) => player.shove(dx, dy),
    door: (id) => {
      const way = activeInterior?.portals?.find((p) => p.id === id);
      if (way) usePortal(way);
    },
    climb: (dy) => {
      if (!activeInterior) return;
      player.shift(0, dy);
      renderer.shiftCamera(0, -dy * 32);
      net.sendPortal("loop", activeInterior.id);
    },
    tug: (dvx, dvy, towed) => player.tug(dvx, dvy, towed),
    drift: (vx, vy) => player.drift(vx, vy),
    stopClock: (text) => campusLife.stop(text),
    hail: (text) => {
      player.chatText = text;
      player.chatUntil = performance.now() + 3600;
      net.sendChat(text);
    },
    seatedAt: (x, y) => mySitting && !activeInterior && Math.hypot(player.x - x, player.y - y) < 0.8,
    scenery: () => ({ grid, tilemap, things: [buildingList, objectList], sprites }),
    tabletop: () => {
      let pokedAt = -Infinity;
      void import("./tabletop").then((m) =>
        m.openTabletop({
          grid,
          sprites,
          things: worldEntities,
          tile: (x, y) => {
            const data = tilemap?.getData();
            return data ? getTileCode(data, x, y) : "G";
          },
          me: player,
          others: () => net.entities.values(),
          poke: (x, y) => {
            const now = performance.now();
            if (now - pokedAt < POKE_REST_MS + 200) return false;
            pokedAt = now;
            net.sendToy({ k: "poke", x: player.x, y: player.y, tx: x, ty: y });
            // Near enough to look up and see it coming
            if (Math.hypot(x - player.x, y - player.y) < 12) window.setTimeout(closeSheet, 420);
            return true;
          },
        })
      ).catch(() => showSysToast("The table is under a cloth. Try again in a moment.", 3000));
    },
    nameOf: (id) => net.entities.get(id)?.name ?? null,
    note: (deed) => {
      mischief?.note(deed);
      if (deed === "bell") passport.award("landmark_secret");
    },
    bump: (x, y) => {
      critters.jolt(x, y);
      for (const bus of busSystem.buses) if (Math.hypot(bus.x - x, bus.y - y) < 1.5 && performance.now() - (bus.joltAt ?? -Infinity) > 900) bus.joltAt = performance.now();
    },
    land: () => {
      const data = tilemap?.getData();
      return data ? { x: data.origin.x, y: data.origin.y, w: data.width, h: data.height } : null;
    },
    tip: (on) => renderer.tip(on),
    weather: (snow) => weather.lend(snow ? "snow" : null, performance.now()),
    daylight: (at) => void (weather.daylight = at),
    waves: (x, y) => easterEggs.bellWaves(x, y, performance.now()),
    photo: snap,
    places: () => config.pois,
    namedThings: () => interactables,
  });
  dialogue.extraOptions.push((id) => toys.dare(id));
  dialogue.extraOptions.push((id) => toys.praise(id));
  // She is standing in front of it
  dialogue.extraOptions.push((id) => {
    const home = id === "meiling" && !activeInterior ? getInteriorForBuilding("bldg_2") : undefined;
    return home ? { prompt: "Is anybody at home?", answer: "", onSelect: () => enterBuilding(home) } : null;
  });
  dialogue.extraOptions.push((id) => toys.volunteer(id));
  for (const n of [0, 1]) dialogue.extraOptions.push((id) => toys.outings.ask(id, n));
  for (const n of [0, 1]) dialogue.extraOptions.push((id) => lost?.ask(id)[n] ?? null);
  onPress(toyBtn, () => toys.use(performance.now()), () => {
    if (!toys.outings.clutches()) toys.letGo();
  });
  if (HANDS) hud.chatInput.placeholder = "Say something";
  const trickBtn = document.getElementById("trick-btn") as HTMLButtonElement;
  const hornBtn = document.getElementById("horn-btn") as HTMLButtonElement;
  onPress(hornBtn, () => riding.horn(performance.now()));
  let lapSlip: HTMLDivElement | null = null;
  const riding: Riding = new Riding({
    grid,
    player,
    transport,
    entities: () => net.entities,
    ride: () => (activeInterior ? 0 : myVehicle),
    setRide: (ride) => {
      myVehicle = ride;
      hud.setVehicle(ride);
      persistPlayerState(true);
    },
    toast: showSysToast,
    shake: (px, ms) => {
      transport.shakeMag = px;
      transport.shakeUntil = performance.now() + ms;
    },
    hop: (id) => toys.hop(id, performance.now()),
    trodden: (id) => {
      toys.fright(id, performance.now(), "rubber boot");
      if (id === 0) mischief?.note("trodden");
    },
    send: (ask) => net.sendToy(ask),
    myId: () => net.myId,
    kit: () => net.kit,
    garage: () => {
      const ride = (myVehicle > 0 && myVehicle < RIDE_COUNT && myVehicle !== Ride.Ufo ? myVehicle : Ride.Scooter) as VehicleKind;
      void import("./garage").then((m) =>
        m.openGarage({
          kit: net.kit,
          rideName: rideSpec(ride).name,
          paint: (ctx, kit, view) => sprites.drawCharacter(ctx, lookSprite(config.playableSkins, mySkinIdx), 0, 0, view ? Dir.Down : Dir.Right, false, 0, 0, seenRide(ride, 0, 0, kit), false),
          change: (kit) => {
            net.kit = kit;
            setMyKit(kit);
            localStorage.setItem("rtu.kit", String(kit));
            net.updateMeta(myName, lookIdx());
          },
        })
      ).catch(() => showSysToast("The shutter is stuck. Try again in a moment.", 3000));
    },
    me: () => ({ name: myName, skin: Math.max(0, mySkinIdx), kit: net.kit }),
    shade: (who, x, y, dir, moving, ride, kit, bow) => toys.shade(who, x, y, 0, dir, moving, ride, kit, bow),
    note: (deed) => mischief?.note(deed),
    lapSlip: (text) => {
      if (!lapSlip) {
        lapSlip = document.createElement("div");
        lapSlip.className = "ride-slip";
        document.body.appendChild(lapSlip);
      }
      lapSlip.style.display = text ? "block" : "none";
      if (text) lapSlip.textContent = inHand(text);
    },
    photo: snap,
    sprite: (path) => sprites.get(path),
    size: () => toys.sizeOf(0, performance.now()),
    clockSec: (at) => net.getBusClockSec(at),
    intent: () => player.intent(),
    salute: (x, y) => easterEggs.triggerHisoutensoku(x, y, performance.now(), grid),
    person: (sheet, x, y, z) => toys.passing(sheet, x, y, z, Dir.Right),
    ice: (x, y) => toys.ice(x, y),
    slick: (x, y) => toys.slick(x, y),
    light: () => toys.outings.weightless(),
    engaged: (id) => activeInterior?.id === MOON || Boolean(toys.brawl?.engaged(id)),
    loose: () => Boolean(net.myId) && !activeInterior && !dialogue.isOpen && !isAnyUiBusy() && !transport.isActive() && !busSystem.isRiding() && !mySitting && !editor?.enabled && !toys.holdsStill(),
    hail: (line) => {
      player.chatText = line;
      player.chatUntil = performance.now() + 3600;
      net.sendChat(line);
    },
  });
  toys.riding = riding;
  const earthWorld = player.driveWorld;
  const roomWorld = { land: (x: number, y: number) => Boolean(activeInteriorGrid?.isWalkable(x, y)), water: () => false, ice: (x: number, y: number) => toys.room?.slick?.(x, y) ?? false };
  const moonWorld = { land: (x: number, y: number) => Boolean(activeInteriorGrid?.isWalkable(x, y)), water: () => false, light: true };
  trickBtn.addEventListener("pointerdown", (e) => {
    if (busSystem.isRiding()) busSystem.onKeyDown(" ", grid);
    else if (transport.mode === "boat") transport.onKeyDown(" ", grid, performance.now());
    else if (riding.towed) riding.cheer(performance.now());
    else player.trickHeld = true;
    trickBtn.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  for (const end of ["pointerup", "pointercancel", "lostpointercapture"]) trickBtn.addEventListener(end, () => (player.trickHeld = false));
  trickBtn.addEventListener("contextmenu", (e) => e.preventDefault());
  // After everything the first minute needs
  window.setTimeout(() => void toys.loadCast().catch(() => {}), 6000);

  const renderOpts = {
    now: 0,
    dt: 0,
    simMs: 0,
    rttMs: 0,
    jitterMs: 0,
    slowLine: undefined as string | undefined,
    grid,
    groundImg,
    tilemap,
    interior: null as InteriorDef | null,
    sprites,
    skins,
    worldVersion,
    awayVersion,
    buildingList,
    objectList,
    entities: net.entities,
    local: player,
    renderX: player.x,
    renderY: player.y,
    myName,
    mySkinIdx,
    myVehicle: 0 as VehicleKind,
    myTyping: false,
    mySitting: false,
    dialogueOpen: false,
    editMode: false,
    hoverTile: null as Vec2 | null,
    selectedEntityId: null as string | null,
  };

  let windowFocused = typeof document === "undefined" ? true : document.hasFocus();
  let lastRenderAt = 0;
  window.addEventListener("focus", () => { windowFocused = true; });
  window.addEventListener("blur", () => { windowFocused = false; });

  function frame(now: number): void {
    // Skip rendering while tab is hidden; 9.5ms cap smoothly locks 60/75/90/100Hz & halves 120Hz->60 / 144Hz->72 / 240Hz->80 with zero judder!
    if (document.hidden) {
      requestAnimationFrame(frame);
      return;
    }
    const minFrameMs = windowFocused ? 9.5 : 66;
    if (lastRenderAt > 0 && now - lastRenderAt < minFrameMs) {
      requestAnimationFrame(frame);
      return;
    }
    lastRenderAt = now;
    const perfOn = renderer.perfOn;
    if (perfOn) profiler.begin(now);
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    watchFrames++;
    if (now - watchAt >= 1000) {
      const fps = (watchFrames * 1000) / Math.max(1, now - watchAt);
      watchFrames = 0;
      watchAt = now;
      if (watchdog.sample(fps, windowFocused && !document.hidden && bootStage === "shown", now) === "stepdown") {
        renderer.stepDownQuality();
      }
    }

    if (activeInterior) {
      if (activeInterior.id !== lastDistrictInteriorId) {
        lastDistrictInteriorId = activeInterior.id;
        lastDistrict = activeInterior.id;
        lastDistrictTx = NaN;
        lastDistrictTy = NaN;
        showPlace(activeInterior.title, activeInterior.subtitle, 3400);
      }
    } else {
      lastDistrictInteriorId = "";
      const tx = Math.round(player.x);
      const ty = Math.round(player.y);
      if (tx !== lastDistrictTx || ty !== lastDistrictTy) {
        lastDistrictTx = tx;
        lastDistrictTy = ty;
        const dist = detectDistrict(tx, ty);
        if (dist !== lastDistrict) {
          lastDistrict = dist;
          showPlace(dist);
        }
        passport.recordDistrict(dist);
      }
    }

    // Tea and skewers. On a ride this is only the pace of click-to-walk: the rest is in `drive.ts`
    const hasBoost = now < boostUntil;
    const onMoon = activeInterior?.id === MOON;
    player.driveWorld = onMoon ? moonWorld : earthWorld;
    if (!onMoon && activeInterior && toys.room) player.driveWorld = roomWorld;
    player.ride = onMoon ? (mySitting ? 0 : Ride.Feet) : activeInterior ? (mySitting ? 0 : (toys.room?.footing() ?? 0)) : mySitting || transport.isActive() || busSystem.isRiding() || editor?.enabled || riding.towed ? 0 : myVehicle || toys.footing();
    const boostMult = hasBoost ? (player.ride !== 0 ? 1.2 : 1.4) : 1.0;
    player.speed = (player.ride !== 0 ? rideSpec(player.ride).top : basePlayerSpeed) * boostMult * toys.pace(now);
    player.haste = hasBoost ? 1.2 : 1;
    player.deaf = Boolean(toys.room?.deaf?.());
    const boostSec = hasBoost ? Math.ceil((boostUntil - now) / 1000) : 0;
    if (boostSec !== lastBoostSec) {
      lastBoostSec = boostSec;
      hud.setBoost(boostSec > 0 ? `${boostLabel} ${boostSec}s` : null);
    }

    const tSim0 = perfOn ? performance.now() : 0;
    player.cameraYawRad = activeInterior ? 0 : renderer.getCameraYawRad();
    dialogue.tick(now);
    easterEggs.tick(dt, now);
    spellFx.tick(dt);
    if (!activeInterior) {
      const pPx = (player.x + 0.5 - grid.originX) * grid.tileSize;
      const pPy = (grid.originY + grid.height - 1 - player.y + 0.5) * grid.tileSize;
      benchPatience(now);
      passport.tickTrail(dt, now, pPx, pPy, player.moving, !transport.isActive() && !busSystem.isRiding());
      const activeCam = transport.mode === "boat" ? transport.getCameraTarget() : null;
      const critPlayerX = activeCam ? activeCam.x : player.x;
      const critPlayerY = activeCam ? activeCam.y : player.y;
      const critPlayerActive = !busSystem.isRiding() && (!transport.isActive() || transport.mode === "boat");
      critters.tick(
        standstill || halted || easterEggs.isTimeStopped(now) ? 0 : dt,
        grid,
        tilemap ? tilemap.getData() : null,
        critPlayerX,
        critPlayerY,
        critPlayerActive,
      );
    }
    if (!activeInterior) {
      const liveClockSec = net.getBusClockSec(now);
      const freezeVehicles = (standstill || halted || easterEggs.isTimeStopped(now)) && !busSystem.isRiding() && !transport.isActive();
      if (freezeVehicles) {
        if (frozenTransitClockSec === null) frozenTransitClockSec = liveClockSec;
        transport.setClockSec(frozenTransitClockSec);
        busSystem.tick(0, grid, frozenTransitClockSec);
      } else {
        frozenTransitClockSec = null;
        transport.setClockSec(liveClockSec);
        transport.tick(dt, now, grid, tilemap ? tilemap.getData() : null);
        busSystem.tick(dt, grid, liveClockSec);
      }
    } else {
      frozenTransitClockSec = null;
    }

    const campusClockSec = net.getBusClockSec(now);
    if (net.myId) campusLife.tick(campusClockSec, bootStage !== "shown");
    if (activeInterior) {
      mood.minute = campusLife.minute;
      // Midnight, or the clock has only just been set: the way is another one
      if (net.myId && (mood.day !== campusLife.day || (misty(activeInterior) && !lost))) wander(activeInterior, null);
      mood.clock = campusClockSec;
      mood.px = (player.x + 0.5) * 32;
      mood.py = (activeInterior.height - player.y - 0.5) * 32;
      mood.moving = player.moving || player.driving;
      lost?.tick();
    }
    weather.setCampusMinute(skyMinute ?? campusLife.minute, campusLife.day);
    unnoticed.tick(dt, net.entities.values(), player.x, player.y, player.dir, cameraMode.isOpen());
    if (net.myId && !activeInterior && !dialogue.isOpen && !transport.isActive() && !busSystem.isRiding()) {
      const keine = keineNpc();
      if (keine) campusLife.checkHomeroom(Math.hypot(keine.x - player.x, keine.y - player.y));
    }

    if (musicWanted && followMusic && now >= musicFollowAt) {
      musicFollowAt = now + 250;
      const at = activeInterior ? returnOutdoorPos : player;
      followMusic(at.x, at.y);
    }
    transport.setPad(player.pad.x, player.pad.y);
    if (net.myId) toys.tick(now, !activeInterior);
    const flying = transport.flightStyle === Flight.Catapult;
    if (flying && !wasFlying) mischief?.note("catapult");
    wasFlying = flying;
    if (net.myId && !activeInterior) {
      incident?.walk(player.x, player.y);
      if (campusLife.minute < 360 && skyMinute === null && !toys.busyNight && !dialogue.isOpen && !isAnyUiBusy() && !transport.isActive() && !busSystem.isRiding()) mischief?.haunt(player.x, player.y);
    }

    const curGrid = activeGrid();
    const locked =
      dialogue.isOpen ||
      Boolean(activities?.isOpen) ||
      Boolean(thesis?.isOpen) ||
      Boolean(incident?.isOpen) ||
      easterEggs.isModalOpen() ||
      isBatch3ModalOpen() ||
      hud.isModalOpen ||
      Boolean(minimap?.isExpanded) ||
      Boolean(toys.room?.holds?.(now)) ||
      (!activeInterior && (transport.isActive() || busSystem.isRiding() || toys.holdsStill() || riding.towed));
    simAccum += dt;
    if (simAccum >= FIXED_DT) {
      // Rebuild local occupancy only at 30 Hz AND only while player is actually moving/inputting
      if (player.hasActiveMotion()) {
        curGrid.clearOccupants();
        for (const e of net.entities.values()) {
          if (e.sitting || (!activeInterior && perchOf(spriteOfSkin(e.skinIdx), e.isNpc, e.moving))) continue;
          const dx = e.tx - player.x;
          const dy = e.ty - player.y;
          if (dx * dx + dy * dy <= 576) {
            curGrid.claim(Math.round(e.tx), Math.round(e.ty), e.id);
          }
        }
      }
      while (simAccum >= FIXED_DT) {
        player.stepFixed(FIXED_DT, curGrid, net.myId, locked || mySitting, net.entities, interactWith);
        riding.scrum.step(now);
        simAccum -= FIXED_DT;
      }
      if (!activeInterior && !locked && !mySitting && !editor?.enabled) {
        if (easterEggs.checkTewiPitfall(player.x, player.y, now, grid)) {
          mischief?.note("pitfall");
          net.sendToy({ k: "hop", x: player.x, y: player.y });
        }
      }
      if (activeInterior && !player.moving) {
        const portal = interiorPortalAt(activeInterior, player.x, player.y);
        if (portal && !locked) {
          usePortal(portal);
        } else if (isInteriorExitTile(activeInterior, player.x, player.y)) {
          exitBuilding();
        } else if (pendingStation && Math.hypot(player.x - pendingStation.x, player.y - pendingStation.y) <= 1.65) {
          interactWithStation(pendingStation);
        }
      }
      persistPlayerState(false, now);

      // Update nearby prompt at 30 Hz (not 60-120 Hz display refresh)
      if (now - lastPromptScanAt >= 33) {
        lastPromptScanAt = now;
        if (activeInterior && !mySitting) {
          player.nearbyTarget = null;
          nearbyStation = null;
          nearbyPortal = null;
          nearbyDoor = null;
          if (!locked) {
            let bestD2 = 1.65 * 1.65;
            for (let i = 0; i < activeInterior.stations.length; i++) {
              const st = activeInterior.stations[i];
              const sdx = st.x - player.x;
              const sdy = st.y - player.y;
              const d2 = sdx * sdx + sdy * sdy;
              if (d2 < bestD2) {
                bestD2 = d2;
                nearbyStation = st;
              }
            }
          }
          // Indoor NPCs, inspectable props and seats (stations win when both are in reach)
          const nearby = nearbyStation ? null : player.findNearby(locked, net.npcs, interiorEntities(activeInterior));
          if (!nearbyStation && !nearby && !locked && activeInterior.portals) {
            for (const pt of activeInterior.portals) {
              if (!pt.shut && pt.tiles.some((t) => Math.hypot(t.x - player.x, t.y - player.y) <= 1.5)) {
                nearbyPortal = pt;
                break;
              }
            }
          }
          if (nearbyStation) {
            hud.setTalkPrompt(`${nearbyStation.icon} ${nearbyStation.label}`, "station", true);
          } else if (nearby) {
            const seat = nearby.kind === "world" && isBenchEntity(nearby.entity);
            const seatLabel = nearby.kind === "world" && nearby.entity.sprite?.includes("table") ? "Reading Chair" : "Bench";
            hud.setTalkPrompt(seat ? seatLabel : getNearbyPromptLabel(nearby, config), seat ? "sit" : nearby.kind, Boolean(player.engagedTarget));
          } else if (nearbyPortal) {
            hud.setTalkPrompt(nearbyPortal.label, "enter", false);
          } else {
            hud.setTalkPrompt(null, "station", false);
          }
        } else if (standstill) {
          // Nobody has anything to say in no time
          nearbyStation = nearbyPortal = nearbyDoor = player.nearbyTarget = null;
          hud.setTalkPrompt(null, "station", false);
        } else if (mySitting) {
          nearbyStation = null;
          player.nearbyTarget = null;
          hud.setTalkPrompt("Stand up", "stand", true);
        } else {
          nearbyStation = null;
          nearbyPortal = null;
          nearbyDoor = null;
          if (!locked && !editor?.enabled) {
            for (const d of allInteriorDoors()) {
              if (Math.hypot(d.door.x - player.x, d.door.y - player.y) <= 1.6) {
                nearbyDoor = d;
                break;
              }
            }
          }
          const passingBus = !locked && !editor?.enabled ? busSystem.findNearbyBus(player.x, player.y, 3.2) : null;
          const nearby = player.findNearby(locked || Boolean(editor?.enabled), net.npcs, interactables);
          const enterDef = nearby?.kind === "world" ? getInteriorForBuilding(nearby.entity.id) : undefined;
          const isBusStop = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("touhou_bus_stop"));
          const isBoatPier = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("boat_pier"));
          const isCatapult = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("kappa_catapult"));
          const isCableCar = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("kappa_cable_tower"));
          const isYukariGap = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("yukari_gap_rift"));
          const isRideDock =
            nearby?.kind === "world" &&
            (nearby.entity.interactPreset === "bluebike" ||
              Boolean(nearby.entity.sprite?.includes("bluebike")) ||
              Boolean(nearby.entity.sprite?.includes("marisa_broom_rack")));
          const isSeat = nearby?.kind === "world" && isBenchEntity(nearby.entity);
          const isCafeSeat = isSeat && Boolean(nearby?.entity.sprite?.includes("cafe_table"));
          const isOnsen = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("hakurei_onsen"));
          const isSunflowerArbor = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("sunflower_arbor"));
          const isYagura = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("festival_yagura"));
          const isKingyo = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("kingyo_stall"));
          const isFishingDeck = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("fishing_deck"));
          const isBonfire = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("autumn_bonfire"));
          const isCauldron = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("witch_cauldron"));
          const isVending = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("outside_vending"));
          const isClockTower = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("scarlet_clock_tower"));
          const isBellPavilion = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("myouren_bell_pavilion"));
          const isHisoutensoku = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("hisoutensoku_statue"));
          const isDonationBox = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("donation_box"));
          const isMochiMortar = nearby?.kind === "world" && Boolean(nearby.entity.sprite?.includes("eientei_mortar"));
          const nearbyLabel = passingBus
            ? passingBus.gone ? "nothing in particular" : `🚌 Board ${passingBus.code}`
            : enterDef
              ? toys.outings.nowhere(enterDef.returnDoor.x, enterDef.returnDoor.y) ? "nothing at all" : enterDef.doorLabel
              : isBusStop
                ? "🚌 Wait at the bus stop"
                : isBoatPier
                  ? "🚣 Launch Lotus Rowboat"
                  : isCatapult
                    ? "🎯 Aim & Launch Catapult"
                    : isCableCar
                      ? "🚠 Board Kappa Cable Car"
                      : isYukariGap
                        ? "🌀 Step into Yukari's Gap"
                        : isRideDock
                          ? "🧹 Borrow a ride"
                          : isOnsen
                            ? "♨ Soak in Hakurei Onsen"
                            : isSunflowerArbor
                              ? "🌻 Rest & Tend · Sunflower Arbor"
                              : isYagura
                                ? "🥁 Beat Festival Taiko"
                                : isKingyo
                                  ? "🐟 Scoop a Goldfish"
                                  : isFishingDeck
                                    ? "🎣 Cast Line · Misty Lake"
                                    : isBonfire
                                      ? "🍠 Roast Sweet Potato"
                                      : isCauldron
                                        ? "🧪 Stir Witch Cauldron"
                                        : isVending
                                          ? "🥤 Use Vending Machine"
                                          : isClockTower
                                            ? "⏱ Stop Time · Scarlet Clock"
                                            : isBellPavilion
                                              ? "🔔 Ring Myouren Bronze Bell"
                                              : isHisoutensoku
                                                ? (riding.giant?.prompt(now) ?? "Pump up Hisoutensoku")
                                                : isDonationBox
                                                  ? "🪙 Toss 5¥ & Draw Omikuji"
                                                  : isMochiMortar
                                                    ? "🍡 Pound Lunar Mochi"
                                                    : isSeat
                                                      ? (isCafeSeat ? "Café Chair" : "Bench")
                                                      : getNearbyPromptLabel(nearby, config);
          const lift = locked ? null : riding.offer();
          const off = wayOff();
          if (off) {
            hud.setTalkPrompt(off, "leave", true);
          } else if (riding.towed) {
            hud.setTalkPrompt("Let go", "leave", false);
          } else if (lift) {
            hud.setTalkPrompt(lift.label, "hitch", true);
          } else if (passingBus) {
            hud.setTalkPrompt(nearbyLabel, "ride", true);
          } else if (nearbyDoor) {
            hud.setTalkPrompt(nearbyDoor.door.label, "enter", false);
          } else {
            const isScenicActivity =
              isOnsen ||
              isSunflowerArbor ||
              isYagura ||
              isKingyo ||
              isFishingDeck ||
              isBonfire ||
              isCauldron ||
              isVending ||
              isClockTower ||
              isBellPavilion ||
              isHisoutensoku ||
              isDonationBox ||
              isMochiMortar;
            hud.setTalkPrompt(
              nearbyLabel,
              enterDef ? "enter" : (isBusStop || isBoatPier || isRideDock || isCatapult || isCableCar || isYukariGap) ? "ride" : isScenicActivity ? "station" : isSeat ? "sit" : (nearby?.kind ?? "npc"),
              Boolean(player.engagedTarget)
            );
          }
        }
      }
    }
    player.decayVisualError(dt);
    const simAlpha = simAccum / FIXED_DT;
    let renderX = player.prevX + (player.x - player.prevX) * simAlpha + player.visErrX;
    let renderY = player.prevY + (player.y - player.prevY) * simAlpha + player.visErrY;

    const myTyping = hud.isTyping(now);
    if (perfOn) profiler.to(FramePhase.Net, performance.now());
    net.maybeSendPing(now);
    if (activeInterior || (!transport.isActive() && !busSystem.isRiding())) {
      net.maybeSendPos(
        now,
        player.x,
        player.y,
        player.dir,
        player.moving,
        player.stepParity,
        activeInterior ? 0 : myVehicle,
        myTyping,
        mySitting,
        riding.trick
      );
    } else if (!activeInterior && transport.mode === "boat") {
      const boat = transport.boatPose()!;
      net.maybeSendPos(now, boat.x, boat.y, boat.dir, boat.moving, 0, Ride.Boat as VehicleKind, myTyping, false);
    } else if (!activeInterior && busSystem.isRiding()) {
      // Keep server AOI gliding smoothly with the live bus so fellow riders & roadside commuters stay visible all around the 216-tile loop!
      const bCam = busSystem.getCameraTarget();
      if (bCam && now - lastBusAoiSyncAt >= 900 && Math.hypot(bCam.x - lastBusAoiX, bCam.y - lastBusAoiY) >= 4) {
        lastBusAoiSyncAt = now;
        lastBusAoiX = bCam.x;
        lastBusAoiY = bCam.y;
        net.sendTransport("bus", Math.round(bCam.x), Math.round(bCam.y));
      }
    } else if (!activeInterior && transport.mode === "cablecar") {
      // Keep server AOI gliding smoothly beneath cross-campus cable car flights (stops 6 tiles before landing to avoid 600ms rate-limit!)
      const cAoi = transport.getCableAoiSyncTarget(grid);
      if (cAoi && now - lastBusAoiSyncAt >= 900 && Math.hypot(cAoi.x - lastBusAoiX, cAoi.y - lastBusAoiY) >= 4) {
        lastBusAoiSyncAt = now;
        lastBusAoiX = cAoi.x;
        lastBusAoiY = cAoi.y;
        net.sendTransport("cablecar", cAoi.x, cAoi.y);
      }
    }
    if (!standstill) net.tickEntities(now, dt);
    if (!activeInterior) {
      const at = riding.follow(now, renderX, renderY);
      if (at) {
        renderX = at.x;
        renderY = at.y;
      }
    }

    const simMs = perfOn ? performance.now() - tSim0 : 0;
    if (perfOn) profiler.to(FramePhase.Render, performance.now());
    renderOpts.now = now;
    renderOpts.dt = dt;
    renderOpts.simMs = simMs;
    renderOpts.rttMs = net.clock.rttMs;
    renderOpts.jitterMs = net.jitterMs;
    renderOpts.slowLine = perfOn ? profiler.lastSummary(now) : undefined;
    renderOpts.grid = activeGrid();
    renderOpts.groundImg = groundImg;
    renderOpts.tilemap = tilemap;
    renderOpts.interior = activeInterior;
    renderOpts.worldVersion = worldVersion;
    renderOpts.awayVersion = awayVersion;
    renderOpts.buildingList = buildingList;
    renderOpts.objectList = objectList;
    riding.frame(now, dt, renderX, renderY, !activeInterior);
    const aboard = activeInterior ? null : busSystem.isRiding() ? "Bell" : transport.mode === "boat" ? "Dash" : null;
    trickBtn.classList.toggle("on", (player.ride !== 0 && !(activeInterior && inMansion(activeInterior.id))) || riding.towed || aboard !== null);
    if (HANDS && (aboard || myVehicle !== 0)) hud.setTrick(aboard ?? rideSpec(myVehicle).trick);
    hornBtn.classList.toggle("on", myVehicle !== 0);
    renderOpts.renderX = renderX;
    renderOpts.renderY = renderY;
    renderOpts.myName = myName;
    const ro = renderOpts as {
      transport?: TransportController;
      busSystem?: CampusBusSystem;
      easterEggs?: EasterEggController;
      weather?: WeatherController;
      spellFx?: SpellFireworksController;
      passport?: PassportController;
      critters?: AmbientCrittersController;
      toys?: ToyBox;
      unnoticedAlpha?: number;
    };
    ro.transport = transport;
    ro.busSystem = busSystem;
    ro.easterEggs = easterEggs;
    ro.weather = weather;
    ro.spellFx = spellFx;
    ro.passport = passport;
    ro.critters = critters;
    ro.toys = toys;
    ro.unnoticedAlpha = activeInterior ? 1 : unnoticed.alpha;
    renderOpts.mySkinIdx = toys.skinOf(0, lookIdx());
    renderOpts.myVehicle = activeInterior ? 0 : riding.drawnRide;
    renderOpts.myTyping = myTyping;
    renderOpts.mySitting = mySitting;
    renderOpts.dialogueOpen =
      dialogue.isOpen ||
      Boolean(activities?.isOpen) ||
      easterEggs.isModalOpen() ||
      (isBatch3ModalOpen() && !cameraMode.isViewfinderActive());
    renderOpts.editMode = !activeInterior && Boolean(editor?.enabled);
    renderOpts.hoverTile = editor?.hoverTile ?? null;
    renderOpts.selectedEntityId = editor?.selectedEntityId ?? null;
    // The Thesis Office covers the whole screen, so the campus behind it is not drawn
    if (!thesis?.isOpen) renderer.render(renderOpts);
    riding.circuit.drawn();

    if (perfOn) profiler.to(FramePhase.Hud, performance.now());
    minimap?.render(now);

    if (bootCurtain && (spawnAtlasReady || now >= curtainFallbackAt)) {
      bootStage = "shown";
      window.clearTimeout(stallTimer1);
      window.clearTimeout(stallTimer2);
      bootCurtain.classList.add("gone");
      bootCurtain = null;
      takeLink();
      void arrivalLoading?.then((m) => m?.openArrival(
        config.playableSkins,
        mySkinIdx,
        (name, skin) => {
          hud.setName(name);
          hud.setSkin(skin);
        },
        () => showSysToast("📖 Welcome! Your Student Handbook is up here. Say hello to anyone you meet.", 5200)
      ));
      // Stream non-spawn world atlas strictly after first frame is revealed
      loadWorldAtlas();
      // Interior art packs (code-split procedural painters) load in idle time so doors open instantly
      const prefetchArt = () => {
        for (const def of INTERIORS) if (def.art) void loadArtPack(def.art);
      };
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
      if (ric) ric(prefetchArt, { timeout: 4000 });
      else setTimeout(prefetchArt, 1500);
      // The rest of the ground, a piece at a time while we stand still, so that nobody runs into bare canvas
      const paintAhead = () => {
        if (document.hidden || player.moving || transport.isActive() || busSystem.isRiding()) return void setTimeout(paintAhead, 500);
        const at = grid.tileToPixel(player.x, player.y);
        if (!tilemap || tilemap.paintAhead(at.x, at.y)) setTimeout(() => (ric ? ric(paintAhead, { timeout: 2000 }) : paintAhead()), 120);
      };
      setTimeout(paintAhead, 2500);
    }

    if (perfOn) profiler.end(performance.now());
    requestAnimationFrame(frame);
  }

  let bootCurtain = document.getElementById("boot-curtain");
  const curtainFallbackAt = performance.now() + 800;
  requestAnimationFrame(frame);
}

boot().catch((err) => {
  console.error(err);
  // The page itself says so (`index.html`), as it must when we do not even get this far
  window.dispatchEvent(new Event("rtu-lost"));
});
