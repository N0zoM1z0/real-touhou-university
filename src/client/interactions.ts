import { isUnnoticed } from "./unnoticed";
import { TownGrid } from "../shared/grid";
import { vecToDir } from "../shared/protocol";
import { DialogueController, DialogueOption } from "./dialogue";
import { buzz } from "./haptics";
import { NetClient } from "./net";
import { LocalPlayer, PendingInteract } from "./player";
import { InteractActionDef, TownConfig, WorldEntityDef } from "./sprites";

export interface InteractionContext {
  player: LocalPlayer;
  dialogue: DialogueController;
  net: NetClient;
  getGrid: () => TownGrid;
  getConfig: () => TownConfig;
  getWorldEntities: () => WorldEntityDef[];
  getContentHashes: () => Record<string, string>;
  onOpenModal?: (modal: "verify" | "signup") => void;
}

/**
 * Resolves the HUD prompt label for whatever Touhou NPC, Yakumo Gap Station, or landmark/prop
 * is currently targeted by `LocalPlayer.findNearby()`.
 */
export function getNearbyPromptLabel(
  nearby: PendingInteract | null,
  config: TownConfig
): string | null {
  if (!nearby) return null;
  if (nearby.kind === "npc") return isUnnoticed(nearby.entity.name, true) ? "…someone?" : nearby.entity.name;
  if (nearby.entity.transitStation) {
    const stop = config.transitStops?.find((s) => s.id === nearby.entity.transitStation);
    return `Gap Express · ${stop?.name ?? "Station"}`;
  }
  const raw =
    nearby.entity.interact?.speaker ??
    (nearby.entity.interactPreset ? config.interactPresets?.[nearby.entity.interactPreset]?.speaker : undefined) ??
    nearby.entity.id;
  // Keep mobile HUD prompts crisp by trimming parenthetical subtitles on long landmark names
  return raw.length > 28 ? raw.replace(/\s*\([^)]*\)\s*$/, "").trim() : raw;
}

/**
 * Unified interaction dispatcher for Touhou NPCs, Yakumo Gap Express fast-travel stations,
 * multi-fact landmark plaques (with canonical postcards!), and data-driven CTA actions.
 */
export function dispatchInteraction(target: PendingInteract, ctx: InteractionContext): void {
  const { player, dialogue, net } = ctx;
  const config = ctx.getConfig();
  const contentHashes = ctx.getContentHashes();

  buzz("selection");
  player.path.length = 0;
  player.pending = null;
  player.engagedTarget = null;

  if (target.kind === "npc") {
    const e = target.entity;
    player.dir = vecToDir(e.x - player.x, e.y - player.y, player.dir);
    net.sendTalk(e.id, true);
    dialogue.openNpc(e.id, e.name, e.dialogue, e.dialogue ? contentHashes[`dialogues/${e.dialogue}`] : undefined);
    return;
  }

  // Yakumo Gap Express fast travel (resolves live entity positions so F2 moves work!)
  if (target.entity.transitStation && config.transitStops && config.transitStops.length > 1) {
    player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
    const curId = target.entity.transitStation;
    const curStop = config.transitStops.find((s) => s.id === curId);
    const others = config.transitStops.filter((s) => s.id !== curId);
    dialogue.open(
      `Yakumo Gap Express · ${curStop?.name ?? "Station"}`,
      "A purple-ribboned boundary rift hums quietly inside the pavilion. Pick a campus destination:",
      others.map((stop) => ({
        prompt: `Gap-fold to ${stop.name}`,
        answer: "",
        onSelect: () => {
          const liveGrid = ctx.getGrid();
          const liveEnt = ctx.getWorldEntities().find((we) => we.transitStation === stop.id);
          const bx = liveEnt ? Math.round(liveEnt.x) : stop.x;
          const by = liveEnt ? Math.round(liveEnt.y) - 2 : stop.y;
          const dest =
            liveGrid.isWalkable(bx, by) && !liveGrid.isBlocked(bx, by, net.myId)
              ? { x: bx, y: by }
              : liveGrid.randomWalkableNear(bx, by, 4, net.myId);
          player.snapTo(dest.x, dest.y);
          net.sendTransit(stop.id);
          buzz("selection");
        },
      })),
      0,
      "portraits/yukari-mobile.webp"
    );
    return;
  }

  // Landmark / Prop multi-fact plaque + optional portrait + data-driven action button
  const it =
    target.entity.interact ??
    (target.entity.interactPreset ? config.interactPresets?.[target.entity.interactPreset] : undefined);
  if (!it) return;

  player.dir = vecToDir(target.entity.x - player.x, target.entity.y - player.y, player.dir);
  const actionOpt = buildActionOption(it.action, ctx.onOpenModal);
  const opts = actionOpt ? [actionOpt] : [];
  const portrait = "portrait" in it ? it.portrait : undefined;

  if (it.facts && it.facts.length > 0) {
    dialogue.openLandmark(target.entity.id, it.speaker, it.facts, opts, portrait);
  } else {
    dialogue.open(it.speaker, "text" in it ? (it.text ?? "") : "", opts, 0, portrait);
  }
}

function buildActionOption(
  action: InteractActionDef | undefined,
  onOpenModal?: (modal: "verify" | "signup") => void
): DialogueOption | null {
  if (!action) return null;
  if (action.url && /^https?:\/\//i.test(action.url)) {
    const safeUrl = action.url;
    return {
      prompt: `${action.label} ↗`,
      answer: "",
      onSelect: () => {
        window.open(safeUrl, "_blank", "noopener,noreferrer");
      },
    };
  }
  if (action.modal && onOpenModal) {
    const modal = action.modal;
    return {
      prompt: action.label,
      answer: "",
      onSelect: () => onOpenModal(modal),
    };
  }
  return null;
}
