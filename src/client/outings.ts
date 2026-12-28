/**
 * Things to do out of doors that come with their own rules (`outings.ts`): each is a module of its own, fetched when
 * somebody is near it, talks about it, or is seen doing it. `ToyBox` asks here and does not know which is which.
 */
import { CRANE_TABLE, type ToyEvent, type ToyKind } from "../shared/toys";
import { stalkBy } from "../shared/whip";
import { ANT_PATH } from "../shared/ants";
import { ROOT } from "../shared/rhizome";
import { GRILLS } from "../shared/smells";
import { RACK } from "../shared/stilts";
import { hungry } from "../shared/eaten";
import { hornsAt } from "../shared/hakutaku";
import { villageGone } from "../shared/village";
import { moonUp } from "../shared/clonk";
import { POST } from "../shared/duo";
import { nightNumber } from "../shared/instant";
import { clockWaits, TOWER } from "../shared/needle";
import { FLUME, lunchAt } from "../shared/somen";
import { crocsOut, ROW_Y } from "../shared/wani";
import { CANDLES, darkEnough } from "../shared/courage";
import { BELL } from "../shared/bell";
import { nearMortar } from "../shared/mochi";
import { festive, turnOfYear } from "../shared/newyear";
import { JAR } from "../shared/past";
import { Season, seasonNow } from "../shared/season";
import { springAt } from "../shared/spring";
import { BOX } from "../shared/borrow";
import { CIRCLE } from "../shared/bodies";
import { clubsOpen } from "../shared/freshers";
import { YARD } from "../shared/project";
import { KEINE, rollAt } from "../shared/rollcall";
import { COAT_HOOK } from "../shared/coat";
import { TOAD_HOME } from "../shared/toad";
import { HEAP } from "../shared/snowball";
import { CAPE } from "../shared/heads";
import { ROLL } from "../shared/carpet";
import { PERCH } from "../shared/crows";
import { TEA_BELL } from "../shared/teatime";
import { LOOSE_MAT } from "../shared/mats";
import { KNIVES } from "../shared/knife";
import { BANKS } from "../shared/ferry";
import { SATORI } from "../shared/satori";
import { SLIP_TABLE } from "../shared/slips";
import { NOSE } from "../shared/sled";
import { hushNights } from "../shared/imperishable";
import { POT } from "../shared/noodle";
import { HEAD } from "../shared/queue";
import { SWEEP_POST } from "../shared/sweep";
import { MIDDLE } from "../shared/after";
import { KOTATSU } from "../shared/kotatsu";
import { POND } from "../shared/tug";
import { PATCH } from "../shared/puffball";
import { BEAN_STAND } from "../shared/setsubun";
import { TRAY } from "../shared/digits";
import { STAND } from "../shared/daruma";
import { RODS } from "../shared/lure";
import { STAND as PARASOLS } from "../shared/parasol";
import { TALL } from "../shared/seeds";
import { STAGE } from "../shared/band";
import { TOWER as DRUM_TOWER } from "../shared/bon";
import { TUB } from "../shared/fish";
import { ANCHOR } from "../shared/flood";
import { FROM, LANE_Y } from "../shared/vault";
import { SIGN } from "../shared/stroll";
import type { Threat } from "../shared/brink";
import type { Dir } from "../shared/protocol";
import type { Riding } from "./riding";
import type { DialogueOption } from "./dialogue";
import type { Solid } from "./strays";
import type { PartyLender } from "./toys_party";
import type { Scenery } from "./tv/screen";
import { TV_SET } from "../shared/tv";
import type { Billboard } from "./toys";

/** Something lying over the whole campus, one picture for all of it. `rev` goes up when it has changed. */
export interface Floor {
  canvas: HTMLCanvasElement;
  rev: number;
  alpha: number;
}

/** Something that is going on, as a terminal would put it. */
export interface Unit {
  name: string;
  text: string;
  /** Services that somebody has to start by hand, in this order, and how many of them run. */
  parts?: ReadonlyArray<{ x: number; y: number }>;
  running?: number;
  /** Right and wrong so far. */
  guesses?: readonly [number, number];
}

export interface Outing {
  on(ev: ToyEvent, now: number): void;
  tick(now: number, outdoors: boolean): void;
  collect(now: number): void;
  label?(): string | null;
  /** The key was meant for us. */
  use?(now: number): boolean;
  slip?(now: number): string | null;
  /** We are in the middle of it. No bamboo shoots, please. */
  occupied?(): boolean;
  /** Feet stay where they are. */
  holds?(): boolean;
  /** We are on something that moves, and nothing else can have us. */
  afloat?(): boolean;
  /** This resident is busy with us, and not where they usually stand. */
  hides?(id: number): boolean;
  /** In something of ours, which draws whatever is left to see of them. `id` 0 is us. */
  inside?(id: number): boolean;
  /** How much higher their name goes. */
  tall?(id: number): number;
  /** Where they really are, if they have been taken away from their feet. */
  adrift?(id: number, now: number): { x: number; y: number; z: number } | null;
  /** Where we are looking from, if not from our shoulders. */
  gaze?(now: number): { x: number; y: number } | null;
  /** Somebody asked about it. */
  talk?(): void;
  /** There is nothing here, whatever one walks into. */
  nowhere?(x: number, y: number): boolean;
  /** Whatever else there is to do here can wait. */
  urgent?(): boolean;
  /** It was about to happen to them (0 is us), and now it is not. */
  spared?(now: number, id: number): boolean;
  /** A new connection: whatever still holds will be told again, and whatever is not told again is over. */
  forget?(): void;
  /** The key is being held, and that is the point of it. */
  clutches?(): boolean;
  /** Something to stand on where there is only water. */
  bears?(x: number, y: number): boolean;
  /** Hardly any weight on our feet. */
  weightless?(): boolean;
  /** How much of them there is to see. */
  faint?(id: number, now: number): number;
  /** Something has hold of us, and our feet slide. */
  pulls?(): boolean;
  /** We have had a fright. */
  scare?(now: number, by: null): void;
  /** What is on the ground today. */
  floor?(now: number): Floor | null;
  readonly solids?: ReadonlyArray<Solid>;
  /** Off the ground by this many pixels. */
  z?(id: number, now: number): number;
  /** Looking this way, whatever they think. */
  turns?(id: number, now: number): Dir | null;
  /** Has been too close to the sun. */
  tans?(id: number): boolean;
  /** In somebody else's body. */
  wears?(id: number): number | null;
  /** Not looking themselves today: the sheet to take them from instead of `sheet` (see `clothe`). */
  guise?(id: number, sheet: string): string | null;
  /** How fast we are on our own feet, 1 being as ever. */
  gait?(): number;
  /** Shift and X: whatever we are stuck with, away with it. */
  drop?(): boolean;
  /** We have just done our signature. */
  signed?(a: number): void;
  /** There was one of ours in the link. */
  opened?(code: string): void;
  /** For the terminal: how it is going, while it is, and what is the matter with somebody (0 is us). */
  unit?(now: number): Unit | null;
  ails?(id: number): readonly string[];
}

export interface OutingLender extends PartyLender {
  /** Out loud, for everybody. */
  hail(text: string): void;
  soak(why: string): void;
  /** Is this water ice just now? */
  frozen(x: number, y: number): boolean;
  /** Off the ground, and down again. */
  float(id: number, ms: number, px: number): void;
  /** The clock has stopped, and everybody has something better to do. */
  busyNight(): boolean;
  riding(): Riding | null;
  /** Something went well. */
  celebrate(): void;
  /** Somebody who is not here, feet at `z`. `bow` runs from 0 to 1. */
  shade(who: { name: string; skin: number }, x: number, y: number, z: number, dir: Dir, moving: boolean, bow: number): void;
  /** What they say, in a bubble with its foot at `z`. */
  words(text: string, x: number, y: number, z: number): void;
  /** Their signature, as whoever `id` is. */
  signs(id: number, skin: number, x: number, y: number, a: number): void;
  /** What that does to them: how far off the ground, and which way round. */
  px(id: number): number;
  facing(id: number, dir: Dir): Dir;
  /** Where that jizo is, whoever it has taken to. */
  jizo(i: number): { x: number; y: number; z: number };
  /** The ground has just kicked us: whatever we were balancing on is over. */
  jolt(): void;
  /** Out of the sky and onto us, this soon (in ms). */
  dread(now: number): { what: Threat; ms: number } | null;
  /** Flat to `how` of their height, and frightened by `of`. */
  strike(id: number, how: number, of: string): void;
  /** A sheet we have painted ourselves, for `guise`. */
  clothe(key: string, sheet: HTMLCanvasElement): void;
  /** All that is going on, and all that is the matter with somebody. */
  units(now: number): Unit[];
  ails(id: number): string[];
  /** The campus as it stands, wherever we are, for whoever wants to draw it. */
  scenery(): Scenery;
  /** As `Outings.open`. */
  open(k: ToyKind): void;
  /** The pictures the toys put up last frame; the first `count` entries are valid. */
  drawn(): { list: ReadonlyArray<Billboard>; count: number };
}

interface Entry {
  kinds: readonly ToyKind[];
  /** Worth fetching before anybody does anything? */
  near(x: number, y: number, clock: number): boolean;
  load(l: OutingLender): Promise<Outing>;
  /** Who knows about it, and what to ask them. */
  who?: string;
  prompt?: string;
  when?(l: OutingLender, clock: number): boolean;
}

/** Whoever says yes to this indoors would find that it is parked, tied up or perched outside. */
const abroad = (l: OutingLender): boolean => l.host.room() === "outside";

const ENTRIES: readonly Entry[] = [
  { kinds: ["brink"], near: () => true, load: (l) => import("./brink").then((m) => new m.BrinkView(l)) },
  // Once a year, and then nothing else matters
  { kinds: ["leap"], near: () => seasonNow() === Season.NewYear && Math.abs(turnOfYear() - Date.now()) < 150_000, load: (l) => import("./leap").then((m) => new m.LeapView(l)) },
  { kinds: ["past"], near: (x, y) => festive(seasonNow()) || (kept("rtu.past") && Math.hypot(x - JAR.x, y - JAR.y) < 30), load: (l) => import("./past").then((m) => new m.PastView(l)) },
  { kinds: ["clonk"], near: (_x, _y, clock) => moonUp(clock), load: (l) => import("./clonk").then((m) => new m.ClonkView(l)) },
  { kinds: ["needle", "eleven"], near: (x, y, clock) => clockWaits(clock + 20) && Math.hypot(x - TOWER.x, y - TOWER.y) < 32, load: (l) => import("./needle").then((m) => new m.NeedleView(l)) },
  { kinds: ["duo"], near: (x, y) => Math.hypot(x - POST.x, y - POST.y) < 28, load: (l) => import("./duo").then((m) => new m.DuoView(l)) },
  { kinds: ["lure"], near: (x, y) => Math.hypot(x - RODS.x, y - RODS.y) < 28, load: (l) => import("./lure").then((m) => new m.LureView(l)) },
  { kinds: ["hunch"], near: () => false, load: (l) => import("./hunch").then((m) => new m.HunchView(l)), who: "reimu", prompt: "Is there an incident?", when: abroad },
  { kinds: ["stroll"], near: (x, y) => Math.hypot(x - SIGN.x, y - SIGN.y) < 28, load: (l) => import("./stroll").then((m) => new m.StrollView(l)) },
  { kinds: ["band"], near: (x, y) => Math.hypot(x - STAGE.x, y - STAGE.y) < 28, load: (l) => import("./band").then((m) => new m.BandView(l)) },
  { kinds: ["aloof"], near: () => false, load: (l) => import("./aloof").then((m) => new m.AloofView(l)) },
  { kinds: ["thatch"], near: () => false, load: (l) => import("./thatch").then((m) => new m.ThatchView(l)) },
  // Whoever is standing on a house wants to get down before anything else
  { kinds: ["mark"], near: (x, y, clock) => hornsAt(clock) !== null && Math.hypot(x - KEINE.x, y - KEINE.y) < 32, load: (l) => import("./hakutaku").then((m) => new m.HakutakuView(l)) },
  { kinds: ["knock"], near: (x, y, clock) => villageGone(clock + 20) && Math.hypot(x - 4, y + 17) < 40, load: (l) => import("./village").then((m) => new m.VillageView(l)) },
  { kinds: ["eat"], near: (x, y, clock) => hungry(clock) && Math.hypot(x - KEINE.x, y - KEINE.y) < 28, load: (l) => import("./eaten").then((m) => new m.EatenView(l)) },
  // Stalks to bend are everywhere, so whatever stands in one place comes first
  { kinds: ["stilt"], near: (x, y) => Math.hypot(x - RACK.x, y - RACK.y) < 28, load: (l) => import("./stilts").then((m) => new m.StiltView(l)) },
  { kinds: ["ants"], near: (x, y) => ANT_PATH.some((p) => Math.hypot(x - p.x, y - p.y) < 26), load: (l) => import("./ants").then((m) => new m.AntView(l)) },
  { kinds: ["smell"], near: (x, y) => Math.hypot(x - GRILLS[0].x, y - GRILLS[0].y) < 30, load: (l) => import("./smells").then((m) => new m.SmellView(l)) },
  { kinds: ["root"], near: (x, y) => Math.hypot(x - ROOT.x, y - ROOT.y) < 28, load: (l) => import("./rhizome").then((m) => new m.RootView(l)) },
  { kinds: ["bend"], near: (x, y) => stalkBy(x, y) >= 0, load: (l) => import("./whip").then((m) => new m.Whip(l)) },
  { kinds: ["somen"], near: (x, y, clock) => lunchAt(clock) !== null && Math.hypot(x - 38, y - FLUME.y) < 26, load: (l) => import("./somen").then((m) => new m.Somen(l)) },
  {
    kinds: ["gift"], near: () => kept("rtu.five"), load: (l) => import("./treasures").then((m) => new m.Treasures(l)),
    who: "kaguya", prompt: "About those five things you wanted",
  },
  { kinds: ["wani"], near: (x, y, clock) => crocsOut(clock) && Math.hypot(x + 12.5, y - ROW_Y) < 26, load: (l) => import("./wani").then((m) => new m.Wani(l)) },
  {
    kinds: ["nerve"], near: () => false, load: (l) => import("./courage").then((m) => new m.Courage(l)),
    who: "mokou", prompt: "I heard there is a test of courage",
    when: (l, clock) => l.host.room() === "outside" && darkEnough(clock) && !l.busyNight() && Math.hypot(l.host.me.x - CANDLES[0]!.x, l.host.me.y - CANDLES[0]!.y) < 12,
  },
  { kinds: ["legs", "moved"], near: () => false, load: (l) => import("./legs").then((m) => new m.LegsView(l)) },
  { kinds: ["hand"], near: () => false, load: (l) => import("./hands").then((m) => new m.HandsView(l)) },
  { kinds: ["tty", "report"], near: () => false, load: (l) => import("./report").then((m) => new m.ReportView(l)) },
  { kinds: ["quake"], near: () => false, load: (l) => import("./quake").then((m) => new m.QuakeView(l)) },
  // Nothing else matters while one is falling into the sky
  { kinds: ["carpet"], near: (x, y) => Math.hypot(x - ROLL.x, y - ROLL.y) < 28, load: (l) => import("./carpet").then((m) => new m.CarpetView(l)), who: "remilia", prompt: "Do you know where I am going?", when: abroad },
  { kinds: ["crow"], near: (x, y) => Math.hypot(x - PERCH.x, y - PERCH.y) < 28, load: (l) => import("./crows").then((m) => new m.CrowsView(l)), who: "aya", prompt: "Could your crows take me?", when: abroad },
  { kinds: ["tea"], near: (x, y) => Math.hypot(x - TEA_BELL.x, y - TEA_BELL.y) < 28, load: (l) => import("./teatime").then((m) => new m.TeaTimeView(l)), who: "rinnosuke", prompt: "One cup of tea, please.", when: abroad },
  { kinds: [], near: (x, y) => Math.hypot(x - LOOSE_MAT.x, y - LOOSE_MAT.y) < 28, load: (l) => import("./loosemat").then((m) => new m.LooseMat(l)), who: "yukari", prompt: "Where do you live?" },
  { kinds: ["knife"], near: (x, y) => Math.hypot(x - KNIVES.x, y - KNIVES.y) < 28, load: (l) => import("./knife").then((m) => new m.KnifeView(l)), who: "sakuya", prompt: "Could I borrow the red one?", when: abroad },
  { kinds: ["kotatsu"], near: (x, y) => festive(seasonNow()) && Math.hypot(x - KOTATSU.x, y - KOTATSU.y) < 30, load: (l) => import("./kotatsu").then((m) => new m.KotatsuView(l)) },
  { kinds: ["back"], near: () => false, load: (l) => import("./backdoor").then((m) => new m.BackdoorView(l)) },
  { kinds: ["panic"], near: () => false, load: (l) => import("./panic").then((m) => new m.PanicView(l)) },
  { kinds: ["turn"], near: () => false, load: (l) => import("./tenchi").then((m) => new m.TenchiView(l)) },
  { kinds: ["sweep"], near: (x, y) => Math.hypot(x - SWEEP_POST.x, y - SWEEP_POST.y) < 28, load: (l) => import("./sweep").then((m) => new m.SweepView(l)) },
  { kinds: ["after"], near: (x, y) => Math.hypot(x - MIDDLE.x, y - MIDDLE.y) < 28, load: (l) => import("./after").then((m) => new m.AfterView(l)) },
  { kinds: ["rope"], near: (x, y) => seasonNow() === Season.NewYear && Math.hypot(x - POND.x, y - POND.y) < 30, load: (l) => import("./tug").then((m) => new m.TugView(l)) },
  { kinds: ["dream"], near: () => false, load: (l) => import("./dream").then((m) => new m.DreamView(l)) },
  { kinds: ["ferry"], near: (x, y) => BANKS.some((b) => Math.hypot(x - b.x, y - b.y) < 28), load: (l) => import("./ferry").then((m) => new m.FerryView(l)) },
  { kinds: ["mind"], near: (x, y) => Math.hypot(x - SATORI.x, y - SATORI.y) < 28, load: (l) => import("./satori").then((m) => new m.SatoriView(l)) },
  { kinds: ["slip"], near: (x, y) => Math.hypot(x - SLIP_TABLE.x, y - SLIP_TABLE.y) < 28, load: (l) => import("./slips").then((m) => new m.SlipView(l)) },
  { kinds: ["qi"], near: (x, y) => Math.hypot(x + 33, y - 8) < 9, load: (l) => import("./qi").then((m) => new m.LatePalmView(l)) },
  { kinds: ["yule"], near: () => seasonNow() === Season.Christmas, load: (l) => import("./yule").then((m) => new m.YuleView(l)) },
  { kinds: ["noodle"], near: (x, y) => seasonNow() === Season.NewYear && Math.hypot(x - POT.x, y - POT.y) < 34, load: (l) => import("./noodle").then((m) => new m.NoodleView(l)) },
  { kinds: ["queue"], near: (x, y) => seasonNow() === Season.NewYear && Math.hypot(x - HEAD.x, y - HEAD.y) < 34, load: (l) => import("./queue").then((m) => new m.QueueView(l)) },
  { kinds: ["bell"], near: (x, y) => seasonNow() === Season.NewYear || Math.hypot(x - BELL.x, y - BELL.y) < 9, load: (l) => import("./bell").then((m) => new m.Bell(l)) },
  { kinds: ["mochi"], near: (x, y) => nearMortar(x, y, 7), load: (l) => import("./mochi").then((m) => new m.StickyMochi(l)) },
  // The cushions are close to the box, and class comes first
  { kinds: ["roll"], near: (x, y, clock) => rollAt(clock + 20) !== null && Math.hypot(x - KEINE.x, y - KEINE.y) < 28, load: (l) => import("./rollcall").then((m) => new m.RollCall(l)) },
  { kinds: ["fish"], near: (x, y) => Math.hypot(x - TUB.x, y - TUB.y) < 28, load: (l) => import("./fish").then((m) => new m.FishView(l)) },
  { kinds: ["borrow"], near: (x, y) => Math.hypot(x - BOX.x, y - BOX.y) < 26, load: (l) => import("./borrow").then((m) => new m.BorrowView(l)) },
  { kinds: ["cheer"], near: () => false, load: (l) => import("./cheer").then((m) => new m.ThreeCheers(l)) },
  { kinds: ["project"], near: (x, y) => Math.hypot(x - YARD.x, y - YARD.y) < 28, load: (l) => import("./project").then((m) => new m.GroupProjectView(l)) },
  { kinds: ["swap"], near: (x, y) => Math.hypot(x - CIRCLE.x, y - CIRCLE.y) < 28, load: (l) => import("./bodies").then((m) => new m.BodiesView(l)) },
  { kinds: ["leaf"], near: (x, y, clock) => clubsOpen(clock + 20) && Math.hypot(x, y - 9) < 28, load: (l) => import("./freshers").then((m) => new m.Freshers(l)) },
  { kinds: ["coat"], near: (x, y) => Math.hypot(x - COAT_HOOK.x, y - COAT_HOOK.y) < 28, load: (l) => import("./coat").then((m) => new m.CoatView(l)) },
  { kinds: ["toad"], near: (x, y) => Math.hypot(x - TOAD_HOME.x, y - TOAD_HOME.y) < 28, load: (l) => import("./toad").then((m) => new m.ToadView(l)) },
  {
    kinds: ["sled"], near: (x, y) => Math.hypot(x - NOSE.x, y - NOSE.y) < 30, load: (l) => import("./sled").then((m) => new m.SledView(l)),
    who: "cirno", prompt: "About your sled",
  },
  { kinds: ["ball"], near: (x, y) => Math.hypot(x - HEAP.x, y - HEAP.y) < 28, load: (l) => import("./snowball").then((m) => new m.SnowballView(l)) },
  { kinds: ["head"], near: (x, y) => Math.hypot(x - CAPE.x, y - CAPE.y) < 28, load: (l) => import("./heads").then((m) => new m.HeadsView(l)) },
  { kinds: ["puff"], near: (x, y) => Math.hypot(x - PATCH.x, y - PATCH.y) < 28, load: (l) => import("./puffball").then((m) => new m.PuffView(l)) },
  { kinds: ["crane"], near: (x, y) => Math.hypot(x - CRANE_TABLE.x, y - CRANE_TABLE.y) < 28, load: (l) => import("./crane").then((m) => new m.Cranes(l)) },
  { kinds: ["bean"], near: (x, y) => seasonNow() === Season.Setsubun && Math.hypot(x - BEAN_STAND.x, y - BEAN_STAND.y) < 30, load: (l) => import("./setsubun").then((m) => new m.SetsubunView(l)) },
  { kinds: ["spring"], near: (_x, _y, clock) => springAt(clock) !== null, load: (l) => import("./spring").then((m) => new m.SpringView(l)) },
  { kinds: ["sun"], near: () => seasonNow() === Season.NewYear, load: (l) => import("./sunball").then((m) => new m.SunView(l)) },
  { kinds: ["ship"], near: () => seasonNow() === Season.NewYear, load: (l) => import("./takarabune").then((m) => new m.ShipView(l)) },
  { kinds: ["scroll"], near: () => false, load: (l) => import("./scroll").then((m) => new m.ScrollView(l)) },
  { kinds: ["card"], near: () => false, load: (l) => import("./card").then((m) => new m.CardView(l)) },
  { kinds: ["ink", "hung"], near: () => false, load: (l) => import("./ink").then((m) => new m.InkView(l)) },
  // Under everything else that lies on the ground
  { kinds: ["trail"], near: () => false, load: (l) => import("./trails").then((m) => new m.TrailsView(l)) },
  { kinds: ["digits"], near: (x, y) => festive(seasonNow()) && Math.hypot(x - TRAY.x, y - TRAY.y) < 28, load: (l) => import("./digits").then((m) => new m.DigitsView(l)) },
  { kinds: ["daruma"], near: (x, y) => festive(seasonNow()) && (kept("rtu.vow") || Math.hypot(x - STAND.x, y - STAND.y) < 28), load: (l) => import("./daruma").then((m) => new m.DarumaView(l)) },
  {
    kinds: ["tv"], near: (x, y) => Math.hypot(x - TV_SET.x, y - TV_SET.y) < 28, load: (l) => import("./tv/view").then((m) => new m.TvView(l)),
    who: "rinnosuke", prompt: "That box outside, with the pictures?",
  },
  // Good anywhere, so everything else comes first
  { kinds: ["parasol"], near: (x, y) => Math.hypot(x - PARASOLS.x, y - PARASOLS.y) < 28, load: (l) => import("./parasol").then((m) => new m.ParasolView(l)) },
  { kinds: ["seed"], near: (x, y) => Math.hypot(x - TALL.x, y - TALL.y) < 28, load: (l) => import("./seeds").then((m) => new m.SeedView(l)) },
  { kinds: ["flood"], near: (x, y) => Math.hypot(x - ANCHOR.x, y - ANCHOR.y) < 28, load: (l) => import("./flood").then((m) => new m.FloodView(l)) },
  { kinds: ["bon"], near: (x, y) => Math.hypot(x - DRUM_TOWER.x, y - DRUM_TOWER.y) < 28, load: (l) => import("./bon").then((m) => new m.BonView(l)) },
  { kinds: ["vault"], near: (x, y) => Math.hypot(x - FROM, y - LANE_Y) < 34, load: (l) => import("./vault").then((m) => new m.VaultView(l)) },
  { kinds: ["shout"], near: () => false, load: (l) => import("./shout").then((m) => new m.ShoutView(l)) },
  { kinds: ["tale"], near: () => false, load: (l) => import("./tale").then((m) => new m.TaleView(l)) },
  {
    kinds: ["still"], near: () => false, load: (l) => import("./instant").then((m) => new m.InstantView(l)),
    who: "kaguya", prompt: "Could I borrow an instant?", when: (_l, clock) => nightNumber(clock) !== null,
  },
];

/** This browser has something put by. */
function kept(key: string): boolean {
  try {
    return localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}

/** "9 steps north-west". */
export function bearing(dx: number, dy: number): string {
  const ns = Math.abs(dy) > Math.abs(dx) * 0.45 ? (dy > 0 ? "north" : "south") : "";
  const ew = Math.abs(dx) > Math.abs(dy) * 0.45 ? (dx > 0 ? "east" : "west") : "";
  const steps = Math.round(Math.hypot(dx, dy));
  return `${steps} step${steps === 1 ? "" : "s"} ${ns}${ns && ew ? "-" : ""}${ew}`;
}

const NONE: ReadonlyArray<Solid> = [];

export class Outings {
  private readonly up: Array<Outing | null> = ENTRIES.map(() => null);
  private readonly loading: Array<Promise<Outing | null> | null> = ENTRIES.map(() => null);
  private readonly all: Solid[] = [];

  constructor(private readonly l: OutingLender) {}

  private fetch(i: number): Promise<Outing | null> {
    return (this.loading[i] ??= ENTRIES[i]!.load(this.l).then((o) => (this.up[i] = o)).catch(() => (this.loading[i] = null)));
  }

  /** For whoever is being talked to: the `n`th thing they know about. */
  ask(charId: string, n: number): DialogueOption | null {
    const e = ENTRIES.filter((q) => q.who === charId)[n];
    const i = e ? ENTRIES.indexOf(e) : -1;
    if (!e || (e.when && !e.when(this.l, this.l.host.clockSec(performance.now())))) return null;
    return { prompt: e.prompt!, answer: "", onSelect: () => void this.fetch(i).then((o) => o?.talk?.()) };
  }

  signed(a: number): void {
    for (const o of this.up) o?.signed?.(a);
  }

  units(now: number): Unit[] {
    return this.up.flatMap((o) => o?.unit?.(now) ?? []);
  }

  ails(id: number): string[] {
    return this.up.flatMap((o) => o?.ails?.(id) ?? []);
  }

  /** Out of a link. */
  deliver(k: ToyKind, code: string): void {
    void this.fetch(ENTRIES.findIndex((e) => e.kinds.includes(k))).then((o) => o?.opened?.(code));
  }

  /** Somebody asked for this one. */
  open(k: ToyKind): void {
    void this.fetch(ENTRIES.findIndex((e) => e.kinds.includes(k))).then((o) => o?.talk?.());
  }

  z(id: number, now: number): number {
    let px = 0;
    for (const o of this.up) px += o?.z?.(id, now) ?? 0;
    return px;
  }

  turns(id: number, now: number): Dir | null {
    for (const o of this.up) {
      const d = o?.turns?.(id, now) ?? null;
      if (d !== null) return d;
    }
    return null;
  }

  wears(id: number): number | null {
    for (const o of this.up) {
      const s = o?.wears?.(id) ?? null;
      if (s !== null) return s;
    }
    return null;
  }

  guise(id: number, sheet: string): string {
    for (const o of this.up) {
      const s = o?.guise?.(id, sheet) ?? null;
      if (s !== null) return s;
    }
    return sheet;
  }

  gait(): number {
    let k = 1;
    for (const o of this.up) k *= o?.gait?.() ?? 1;
    return k;
  }

  tans(id: number): boolean {
    return this.up.some((o) => o?.tans?.(id));
  }

  drop(): boolean {
    return this.up.some((o) => o?.drop?.());
  }

  nowhere(x: number, y: number): boolean {
    return this.up.some((o) => o?.nowhere?.(x, y));
  }

  /** Also whatever we are in the middle of: nobody answers a telephone while hanging from a clock. */
  urgent(): boolean {
    return this.up.some((o) => o?.urgent?.() || (o?.inside?.(0) && Boolean(o.label?.())));
  }

  /** In the middle of something that has no use for the key just now. */
  waiting(): boolean {
    return this.up.some((o) => o?.inside?.(0) && !o.label?.());
  }

  forget(): void {
    for (const o of this.up) o?.forget?.();
  }

  spared(now: number, id = 0): boolean {
    return this.up.some((o) => o?.spared?.(now, id));
  }

  clutches(): boolean {
    return this.up.some((o) => o?.clutches?.());
  }

  bears(x: number, y: number): boolean {
    return this.up.some((o) => o?.bears?.(x, y));
  }

  weightless(): boolean {
    return this.up.some((o) => o?.weightless?.());
  }

  faint(id: number, now: number): number {
    let k = 1;
    for (const o of this.up) k = Math.min(k, o?.faint?.(id, now) ?? 1);
    return k;
  }

  pulls(): boolean {
    return this.up.some((o) => o?.pulls?.());
  }

  scare(now: number): void {
    for (const o of this.up) o?.scare?.(now, null);
  }

  /** False if it is nothing of ours. */
  on(ev: ToyEvent, now: number): boolean {
    const i = ENTRIES.findIndex((e) => e.kinds.includes(ev.k));
    if (i < 0) return false;
    const o = this.up[i];
    if (o) o.on(ev, now);
    else void this.fetch(i).then((late) => late?.on(ev, performance.now()));
    return true;
  }

  tick(now: number, outdoors: boolean): void {
    const { me } = this.l.host;
    const clock = this.l.host.clockSec(now);
    // The room does the same. On a server that is another module, and here the village would be gone
    hushNights(seasonNow() === Season.NewYear);
    ENTRIES.forEach((e, i) => {
      const o = this.up[i];
      if (o) o.tick(now, outdoors);
      else if (outdoors && !this.loading[i] && e.near(me.x, me.y, clock)) void this.fetch(i);
    });
  }

  collect(now: number): void {
    for (const o of this.up) o?.collect(now);
  }

  /** Whose key it is: what we are in the middle of comes before what we happen to be standing next to. */
  private get keyed(): Outing | null {
    const ours = this.up.find((o) => o?.urgent?.() && o.label?.()) ?? this.up.find((o) => o?.inside?.(0) && o.label?.());
    return ours ?? this.up.find((o) => o?.label?.()) ?? null;
  }

  label(): string | null {
    return this.keyed?.label?.() ?? null;
  }

  use(now: number): boolean {
    const first = this.keyed;
    return Boolean(first?.use?.(now)) || this.up.some((o) => o !== first && Boolean(o?.label?.()) && Boolean(o?.use?.(now)));
  }

  slip(now: number): string | null {
    for (const o of this.up) {
      const s = o?.slip?.(now);
      if (s) return s;
    }
    return null;
  }

  /** The last one lies on top. */
  floors(now: number): Floor[] {
    const out: Floor[] = [];
    for (const o of this.up) {
      const f = o?.floor?.(now);
      if (f && f.alpha > 0) out.unshift(f);
    }
    return out;
  }

  holds(): boolean {
    return this.up.some((o) => o?.holds?.());
  }

  afloat(): boolean {
    return this.up.some((o) => o?.afloat?.());
  }

  occupied(): boolean {
    return this.up.some((o) => o?.occupied?.() || o?.holds?.());
  }

  inside(id: number): boolean {
    return this.up.some((o) => o?.inside?.(id));
  }

  tall(id: number): number {
    let px = 0;
    for (const o of this.up) px += o?.tall?.(id) ?? 0;
    return px;
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    for (const o of this.up) {
      const at = o?.adrift?.(id, now);
      if (at) return at;
    }
    return null;
  }

  gaze(now: number): { x: number; y: number } | null {
    for (const o of this.up) {
      const at = o?.gaze?.(now);
      if (at) return at;
    }
    return null;
  }

  hides(id: number): boolean {
    return id !== 0 && this.up.some((o) => o?.hides?.(id));
  }

  get solids(): ReadonlyArray<Solid> {
    let any = false;
    for (const o of this.up) if (o?.solids?.length) any = true;
    if (!any) return NONE;
    this.all.length = 0;
    for (const o of this.up) if (o?.solids) this.all.push(...o.solids);
    return this.all;
  }
}
