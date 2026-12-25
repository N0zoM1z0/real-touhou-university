import * as THREE from "three";
import type { TownGrid, Vec2 } from "../../shared/grid";
import type { Renderer3DHandle, RenderFrameOpts } from "../render_types";
import type { IncidentWeather } from "../weather";
import { Camera3DController } from "./camera3d";
import { Characters3DLayer } from "./characters3d";
import { tileToWorldX, tileToWorldZ } from "./coords";
import { Entities3DLayer } from "./entities3d";
import { Fx3DLayer } from "./fx3d";
import { Landmarks3DBuilder } from "./landmarks3d";
import { Terrain3DLayer } from "./terrain3d";
import { TextureBridge3D } from "./textures3d";
import { lookSprite } from "../../shared/toys";
import { Toys3DLayer } from "./toys3d";
import { Transit3DLayer } from "./transit3d";
import { Weather3DLayer } from "./weather3d";

export interface CreateCampus3DOptions {
  canvas: HTMLCanvasElement;
  hudCanvas: HTMLCanvasElement;
  onContextLost?: () => void;
}

export interface Extra3DBubble {
  wx: number;
  wy: number;
  wz: number;
  speaker: string;
  text: string;
}

/**
 * Full HD-2D Miniature Diorama Three.js Campus Renderer (`Campus3DRenderer`).
 * Composes:
 *  - Terrain3DLayer (88x56 extruded terrain, sunken shader Misty Lake, stone quays, elevated Vermilion Bridges, distant Gensokyo mountains)
 *  - Entities3DLayer (diorama buildings + bespoke landmarks, props, glowing doorway markers, click ring)
 *  - Characters3DLayer (all Touhou characters as 4-dir camera-relative HD-2D characters, personal rides, crisp #game-3d-hud nameplates & bubbles)
 *  - Phase 2 & 3 pluggable layers (Transit3D, Weather3D, Fx3D/Critters3D, Landmarks3D)
 */
export function createCampus3DRenderer(options: CreateCampus3DOptions): Renderer3DHandle {
  const { canvas, hudCanvas, onContextLost } = options;
  const hudCtx = hudCanvas.getContext("2d")!;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
    // Disabled for fast GPU swap-chain flip (captureFrameToCanvas renders synchronously right before drawImage!)
    preserveDrawingBuffer: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const onLost = (e: Event) => {
    e.preventDefault();
    onContextLost?.();
  };
  canvas.addEventListener("webglcontextlost", onLost);

  const scene = new THREE.Scene();
  const fogColor = new THREE.Color(0xbce0f7);
  const fog = new THREE.FogExp2(fogColor.getHex(), 0.0085);
  scene.background = fogColor.clone();
  scene.fog = fog;

  // Warm miniature-diorama sunlight + soft sky/meadow bounce light
  const hemiLight = new THREE.HemisphereLight(0xdff2ff, 0x5c7352, 1.05);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff5e0, 1.55);
  sunLight.position.set(18, 28, 16);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  sunLight.shadow.camera.near = 4;
  sunLight.shadow.camera.far = 84;
  sunLight.shadow.camera.left = -20;
  sunLight.shadow.camera.right = 20;
  sunLight.shadow.camera.top = 20;
  sunLight.shadow.camera.bottom = -20;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.035;
  scene.add(sunLight);
  scene.add(sunLight.target);

  const camera3d = new Camera3DController();
  const textures = new TextureBridge3D();
  const terrain = new Terrain3DLayer();
  const landmarks3d = new Landmarks3DBuilder();
  const entities3d = new Entities3DLayer(textures);
  entities3d.setBespokeLandmarkBuilder(
    (ent, wx, by, wz, ref, tex) => landmarks3d.build(ent, wx, by, wz, ref, tex),
    () => landmarks3d.clearGeometries()
  );
  const characters3d = new Characters3DLayer(textures);
  const transit3d = new Transit3DLayer(textures);
  const toys3d = new Toys3DLayer(textures);
  const weather3d = new Weather3DLayer();
  const fx3d = new Fx3DLayer();
  const extraBubbles: Extra3DBubble[] = [];

  scene.add(weather3d.group);
  scene.add(terrain.group);
  scene.add(entities3d.group);
  scene.add(characters3d.group);
  scene.add(transit3d.group);
  scene.add(toys3d.group);
  scene.add(fx3d.group);

  let vw = window.innerWidth || 1;
  let vh = window.innerHeight || 1;
  let dpr = 1;
  let dprScale = 1;
  let qualityTier = 0; // 0=High, 1=Balanced (30Hz shadow / 0.75 DPR), 2=Performance (shadows off / 0.6 DPR)
  let shadowTick = 0;
  let lastSunX = NaN;
  let lastSunEast = NaN;
  let lastSunZ = NaN;
  let lastEntVer = -1;
  let canvasRect = canvas.getBoundingClientRect();
  let lastGrid: TownGrid | null = null;
  let fadeAlpha = 0;
  let fadeHold = false;
  let fpsSmooth = 60;
  let simMsSmooth = 0;
  let drawMsSmooth = 0;
  let lastPerfPaint = 0;
  const perfHud = document.getElementById("perf-hud");

  const resize = () => {
    if (canvas.style.display === "none") return;
    vw = window.innerWidth || 1;
    vh = window.innerHeight || 1;
    const nativeDpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const maxPx = 1920 * 1080;
    const fitDpr = Math.sqrt(maxPx / Math.max(1, vw * vh));
    let rawDpr = nativeDpr * dprScale;
    if (rawDpr > fitDpr) rawDpr = Math.max(0.75, fitDpr);
    dpr = Math.max(0.5, rawDpr);

    renderer.setPixelRatio(dpr);
    renderer.setSize(vw, vh, false);

    hudCanvas.width = Math.max(2, Math.floor(vw * dpr));
    hudCanvas.height = Math.max(2, Math.floor(vh * dpr));
    hudCanvas.style.width = `${vw}px`;
    hudCanvas.style.height = `${vh}px`;

    camera3d.setAspect(vw / vh);
    const r = canvas.getBoundingClientRect();
    if (r.width > 1 && r.height > 1) {
      canvasRect = r;
      camera3d.setCachedRect(r);
    }
  };
  resize();
  window.addEventListener("resize", resize);

  const render = (opts: RenderFrameOpts) => {
    const tDraw0 = performance.now();
    const { now, dt, simMs, rttMs, jitterMs, slowLine, grid, tilemap, sprites, worldVersion, buildingList, objectList, local, renderX, renderY, transport, busSystem, easterEggs, weather } = opts;
    lastGrid = grid;
    const fxNow = easterEggs ? easterEggs.getFxNow(now) : now;
    const activeWeather: IncidentWeather = weather ? weather.mode : "clear";
    const visualWeather: IncidentWeather = weather ? weather.visualMode() : "clear";

    if (dt > 0) fpsSmooth = fpsSmooth * 0.9 + (1 / dt) * 0.1;

    // 1. Ensure static terrain & world entity meshes are built
    terrain.ensureBuilt(tilemap, worldVersion);
    const tileData = tilemap?.getData() ?? null;
    entities3d.ensureBuilt(buildingList, objectList, sprites, tileData, worldVersion * 4096 + (opts.awayVersion ?? 0));

    // 2. Follow camera target (player, bus, boat, catapult, or elevated cable car!)
    const tCam = transport?.getCameraTarget() ?? busSystem?.getCameraTarget() ?? opts.toys?.eyes(now) ?? null;
    const camTileX = tCam ? tCam.x : renderX;
    const camTileY = tCam ? tCam.y : renderY;
    const camElev = transport?.mode === "cablecar" ? 3.8 : transport?.mode === "catapult_fly" ? 2.4 : 0.35 + (((opts.toys?.riding?.upOf(0) ?? 0) + (opts.toys?.lifted(0, now) ?? 0)) / 32) * 0.8;

    let shakeX = 0;
    let shakeY = 0;
    if (transport) {
      const s = transport.getShakeOffset(now);
      shakeX += s.sx;
      shakeY += s.sy;
    }
    if (easterEggs) {
      const s = easterEggs.getShakeOffset(now);
      shakeX += s.sx;
      shakeY += s.sy;
    }

    camera3d.update(dt, camTileX, camTileY, camElev, Boolean(tCam), shakeX, shakeY, grid);
    const camYaw = camera3d.getYawRad();

    // Anchor shadow frustum cleanly around active camera target + throttle shadow pass to 30Hz (or immediate on snap/rebuild)
    const sx = Math.round(camera3d.target.x);
    const sz = Math.round(camera3d.target.z);
    const sunEast = Math.round((weather ? weather.sunEast : 0.9) * 40) / 40;
    const sunMoved = sx !== lastSunX || sz !== lastSunZ || sunEast !== lastSunEast;
    if (sunMoved) {
      lastSunX = sx;
      lastSunZ = sz;
      lastSunEast = sunEast;
      sunLight.target.position.set(sx, 0, sz);
      sunLight.position.set(sx + sunEast * 20, 28 - Math.abs(sunEast) * 6, sz + 16);
    }
    if (renderer.shadowMap.enabled) {
      const interval = qualityTier >= 1 ? 3 : 2;
      if (sunMoved || entities3d.buildVersion !== lastEntVer || ++shadowTick >= interval) {
        lastEntVer = entities3d.buildVersion;
        shadowTick = 0;
        renderer.shadowMap.needsUpdate = true;
      }
    }

    // 3. Update weather, sky dome, lighting, lantern lights, animated terrain, entities, characters, 3D transit & 3D FX
    weather3d.update(
      dt,
      fxNow,
      activeWeather,
      camera3d.target,
      camera3d.camera.position,
      scene,
      fog,
      sunLight,
      hemiLight,
      entities3d.lightAnchors,
      entities3d.buildVersion,
      dpr,
      weather ? weather.natural : null,
      weather?.daylight ?? null
    );
    const frost = opts.toys?.frost;
    terrain.setFloors(opts.toys?.outings.floors(now) ?? [], now);
    if (frost) terrain.setIce(frost.centre.x, frost.centre.y, frost.reach(now), frost.cracks(now));
    terrain.update(dt, fxNow, visualWeather, fog.color, fog.density, camYaw, weather ? weather.lakeMist(fxNow) : 0);
    if (weather) entities3d.dragonEyeMat.color.set(weather.dragonEye());
    entities3d.update(now, fxNow, camYaw, local.clickRing, tileData, weather ? weather.darkness(fxNow) : 0);
    const charCullR = camera3d.getPreset() === "overview" ? 36 : 26;
    characters3d.update(opts, camYaw, fxNow, charCullR);

    const hideLocal = Boolean(transport?.hidesGroundPlayer()) || Boolean(busSystem?.isRiding());
    fx3d.update(
      fxNow,
      camYaw,
      grid,
      renderX,
      renderY,
      hideLocal,
      opts.spellFx,
      opts.passport,
      opts.critters
    );

    extraBubbles.length = 0;
    const mySpritePath = opts.toys?.sheetOf(0, opts.mySkinIdx) ?? lookSprite(opts.skins, opts.mySkinIdx);
    transit3d.update(
      now,
      fxNow,
      dt,
      camYaw,
      visualWeather,
      tileData,
      sprites,
      mySpritePath,
      busSystem,
      transport,
      characters3d.busPassengers,
      characters3d.cablePassengers,
      extraBubbles
    );

    toys3d.update(now, camYaw, renderX, renderY, sprites, opts.toys);
    toys3d.drawGiant(camYaw, opts.toys?.riding?.giant ?? null, landmarks3d.giant);

    // 4. Render Three.js 3D scene
    renderer.render(scene, camera3d.camera);

    // 5. Render crisp 2D screen-projected nameplates, chat bubbles, Time Stop tint & fade curtain on `#game-3d-hud`
    if (canvasRect.width <= 1) canvasRect = canvas.getBoundingClientRect();
    characters3d.drawHudOverlay(hudCtx, vw, vh, dpr, canvasRect, camera3d, now, extraBubbles);

    // Sakuya Time Stop cool silver-violet chromatic wash
    if (easterEggs?.isTimeStopped(now)) {
      hudCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hudCtx.fillStyle = "rgba(148, 163, 184, 0.24)";
      hudCtx.fillRect(0, 0, vw, vh);
      hudCtx.strokeStyle = "rgba(199, 210, 254, 0.55)";
      hudCtx.lineWidth = 4;
      hudCtx.strokeRect(2, 2, vw - 4, vh - 4);
    }

    if (fadeAlpha > 0.01) {
      hudCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hudCtx.fillStyle = "#0c0a09";
      hudCtx.globalAlpha = fadeAlpha;
      hudCtx.fillRect(0, 0, vw, vh);
      hudCtx.globalAlpha = 1;
      if (!fadeHold) {
        fadeAlpha = Math.max(0, fadeAlpha - dt * 4.5);
      }
    }

    // 6. Perf HUD (F3)
    if (perfHud && perfHud.classList.contains("open")) {
      const drawMs = performance.now() - tDraw0;
      simMsSmooth = simMsSmooth * 0.85 + simMs * 0.15;
      drawMsSmooth = drawMsSmooth * 0.85 + drawMs * 0.15;
      if (now - lastPerfPaint > 200) {
        lastPerfPaint = now;
        const jitPart = jitterMs !== undefined ? ` (jit ${Math.round(jitterMs)} ms)` : "";
        const info = renderer.info.render;
        perfHud.textContent =
          `MODE  : 3D HD-2D (${camera3d.getPreset()})\n` +
          `FPS   : ${Math.round(fpsSmooth)}\n` +
          `Sim   : ${simMsSmooth.toFixed(2)} ms\n` +
          `Draw  : ${drawMsSmooth.toFixed(2)} ms (${info.calls} calls / ${info.triangles} tris)\n` +
          `RTT   : ${Math.round(rttMs)} ms${jitPart}\n` +
          `DPR   : ${dpr.toFixed(2)} (Q ${Math.round(dprScale * 100)}%)` +
          (slowLine ? `\n${slowLine}` : "");
      }
    }
  };

  return {
    render,
    resize,
    setActive(active: boolean) {
      if (active) {
        resize();
      } else {
        hudCtx.setTransform(1, 0, 0, 1, 0, 0);
        hudCtx.clearRect(0, 0, hudCanvas.width, hudCanvas.height);
      }
    },
    snapCamera(px: number, py: number, grid?: TownGrid) {
      const g = grid ?? lastGrid;
      if (!g) return;
      camera3d.snapTo2DPx(px, py, g);
    },
    viewTiles() {
      return camera3d.viewTiles();
    },
    screenToWorldPx(clientX: number, clientY: number, grid?: TownGrid): Vec2 {
      const g = grid ?? lastGrid;
      if (!g) {
        const pt = camera3d.screenToGround(clientX, clientY, canvas);
        return { x: pt.x * 32, y: pt.z * 32 };
      }
      return camera3d.screenToWorldPx(clientX, clientY, canvas, g);
    },
    screenToTile(clientX: number, clientY: number, _grid: TownGrid): Vec2 {
      return camera3d.screenToTile(clientX, clientY, canvas);
    },
    projectTileToClient(tileX: number, tileY: number, elevTiles = 0) {
      if (canvasRect.width <= 1) canvasRect = canvas.getBoundingClientRect();
      return camera3d.projectWorldToClient(tileToWorldX(tileX), elevTiles, tileToWorldZ(tileY), canvasRect);
    },
    getCameraYawRad: () => camera3d.getYawRad(),
    getPreset: () => camera3d.getPreset(),
    cyclePreset: () => camera3d.cyclePreset(),
    rotateYaw: (deltaRad: number) => camera3d.rotateYaw(deltaRad),
    tiltPitch: (deltaRad: number) => camera3d.tiltPitch(deltaRad),
    zoomBy: (delta: number) => camera3d.zoomBy(delta),
    resetCamera: () => camera3d.reset(),
    stepDownQuality() {
      if (qualityTier >= 2) return false;
      qualityTier++;
      if (qualityTier === 1) {
        dprScale = 0.75;
        weather3d.setParticleBudgetRatio(0.6);
      } else {
        dprScale = 0.6;
        renderer.shadowMap.enabled = false;
        weather3d.setPointLightsEnabled(false);
        weather3d.setParticleBudgetRatio(0.4);
      }
      resize();
      return true;
    },
    triggerFade() {
      fadeHold = false;
      fadeAlpha = 1;
    },
    holdFade() {
      fadeAlpha = 1;
      fadeHold = true;
    },
    releaseFade() {
      fadeHold = false;
    },
    captureFrameToCanvas(targetCtx, sx, sy, sw, sh, dx, dy, dw, dh) {
      try {
        renderer.render(scene, camera3d.camera);
        targetCtx.drawImage(canvas, sx, sy, sw, sh, dx, dy, dw, dh);
        targetCtx.drawImage(hudCanvas, sx, sy, sw, sh, dx, dy, dw, dh);
        return true;
      } catch {
        return false;
      }
    },
    dispose() {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("webglcontextlost", onLost);
      weather3d.dispose();
      transit3d.dispose();
      toys3d.dispose();
      fx3d.dispose();
      terrain.dispose();
      entities3d.dispose();
      landmarks3d.dispose();
      characters3d.dispose();
      textures.dispose();
      renderer.dispose();
    },
  };
}
