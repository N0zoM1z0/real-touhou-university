/** University life, the five toys, Setsubun and the forest (`campus_games.ts`): one referee each, and one campus for all of them. */
import { Manners } from "./after";
import { AntTrain } from "./ants";
import { Backdoor } from "./backdoor";
import { Bodies } from "./bodies";
import { BorrowingRace } from "./borrow";
import { Carpets } from "./carpet";
import { Cheers } from "./cheer";
import { Appetite } from "./eaten";
import { Marking } from "./hakutaku";
import { Doors } from "./village";
import { Borders } from "./brink";
import { FalseMoon } from "./clonk";
import { SLED_ID } from "./carrier";
import { CoatWalk } from "./coat";
import { Crows } from "./crows";
import { Resolutions } from "./daruma";
import { Dreamer } from "./dream";
import { YearMochi } from "./digits";
import { PairFlight } from "./duo";
import { Crossing } from "./ferry";
import { Instants } from "./instant";
import { Hands } from "./hands";
import { HouseWalk } from "./legs";
import { Teletype } from "./tty";
import { EndlessNight } from "./needle";
import type { Body, CampusField } from "./field";
import { Heads } from "./heads";
import { Oversleeping } from "./panic";
import { Leaps } from "./leap";
import { Leftovers } from "./past";
import { Eve, festive } from "./newyear";
import { ENGINE_ID, GroupProject } from "./project";
import { Puffs } from "./puffball";
import { Cracks } from "./quake";
import { Rhizome } from "./rhizome";
import { Register } from "./rollcall";
import { LatePalm } from "./qi";
import { Minds } from "./satori";
import { Season } from "./season";
import { Setsubun } from "./setsubun";
import { Slips } from "./slips";
import { Sledge } from "./sled";
import { Smells } from "./smells";
import { Snowball } from "./snowball";
import { Stilts } from "./stilts";
import { TeaTime } from "./teatime";
import { Turnover } from "./tenchi";
import { Collection } from "./sweep";
import { GreatToad } from "./toad";
import type { ToyAsk, ToyEvent } from "./toys";
import type { TownGrid } from "./grid";
import { RedKnives } from "./knife";
import { Trails } from "./trails";
import { Yuletide } from "./yule";

export const GAME_KINDS: ReadonlySet<string> = new Set(["borrow", "roll", "cheer", "project", "swap", "coat", "toad", "ball", "head", "puff", "bean", "stilt", "ants", "smell", "root", "eat", "knock", "mark", "duo", "brink", "clonk", "still", "needle", "yule", "qi", "legs", "tty", "hand", "quake", "ferry", "mind", "dream", "turn", "panic", "knife", "back", "carpet", "crow", "tea", "slip", "sled", "sweep", "after", "leap", "past", "digits", "daruma"]);
/** Heard all over the campus. The rest is only told to whoever can see it. */
export const FAR_KINDS: ReadonlySet<string> = new Set(["borrow", "swap", "eat", "clonk", "eleven", "yule", "moved", "report", "hand", "trail", "quake", "ferry", "dream", "turn", "panic", "knife", "back", "carpet", "crow", "tea", "slip", "sled", "sweep", "after", "leap", "digits", "daruma"]);

export class CampusGames {
  readonly bodies: Bodies;
  readonly register: Register;
  readonly cheers: Cheers;
  readonly race: BorrowingRace;
  readonly project: GroupProject;
  readonly coat: CoatWalk;
  readonly toad: GreatToad;
  readonly ball: Snowball;
  readonly heads: Heads;
  readonly puffs: Puffs;
  readonly setsubun: Setsubun;
  readonly stilts: Stilts;
  readonly ants: AntTrain;
  readonly smells: Smells;
  readonly root: Rhizome;
  readonly appetite: Appetite;
  readonly doors: Doors;
  readonly marking: Marking;
  readonly duo: PairFlight;
  readonly borders: Borders;
  readonly moon: FalseMoon;
  readonly instants: Instants;
  readonly needle: EndlessNight;
  readonly yule: Yuletide;
  readonly qi: LatePalm;
  readonly legs: HouseWalk;
  readonly tty: Teletype;
  readonly hands: Hands;
  readonly trails: Trails;
  readonly cracks: Cracks;
  readonly ferry: Crossing;
  readonly minds: Minds;
  readonly dreamer: Dreamer;
  readonly turnover: Turnover;
  readonly panic: Oversleeping;
  readonly knives: RedKnives;
  readonly backdoor: Backdoor;
  readonly carpets: Carpets;
  readonly crows: Crows;
  readonly tea: TeaTime;
  readonly slips: Slips;
  readonly sled: Sledge;
  readonly sweep: Collection;
  readonly manners: Manners;
  readonly digits: YearMochi;
  readonly daruma: Resolutions;
  readonly eve = new Eve();
  readonly leaps: Leaps;
  readonly leftovers: Leftovers;

  constructor(field: CampusField, season: () => Season, grid: () => TownGrid) {
    this.bodies = new Bodies(field);
    this.register = new Register(field);
    this.cheers = new Cheers(field);
    // Whoever is in Yuyuko's body has died, as far as a slip of paper is concerned
    this.race = new BorrowingRace({ ...field, charOf: (id) => field.charOf(id, this.bodies.worn.get(id)?.skin) });
    this.project = new GroupProject(field);
    this.coat = new CoatWalk(field);
    this.toad = new GreatToad(field);
    this.ball = new Snowball(field);
    this.heads = new Heads(field);
    this.puffs = new Puffs(field);
    this.setsubun = new Setsubun(field, () => season() === Season.Setsubun);
    this.stilts = new Stilts(field);
    this.ants = new AntTrain(field);
    this.smells = new Smells(field);
    this.root = new Rhizome(field);
    this.appetite = new Appetite(field);
    this.doors = new Doors(field);
    this.marking = new Marking(field);
    this.duo = new PairFlight(field);
    this.borders = new Borders(field);
    this.moon = new FalseMoon(field);
    this.instants = new Instants(field);
    this.needle = new EndlessNight(field);
    this.yule = new Yuletide(field, () => season() === Season.Christmas);
    this.qi = new LatePalm(field);
    this.legs = new HouseWalk(field);
    this.tty = new Teletype(field, this.legs);
    this.hands = new Hands(field);
    this.trails = new Trails(field, grid);
    // One thing at a time for the whole campus
    const quiet = (but: string) => () => Object.entries({ cracks: this.cracks, turnover: this.turnover, panic: this.panic, sweep: this.sweep, leaps: this.leaps }).every(([k, g]) => k === but || !g.busy);
    this.cracks = new Cracks(field, quiet("cracks"));
    this.ferry = new Crossing(field);
    this.minds = new Minds(field);
    this.dreamer = new Dreamer(field);
    this.turnover = new Turnover(field, quiet("turnover"));
    this.panic = new Oversleeping(field, quiet("panic"));
    this.knives = new RedKnives(field);
    this.backdoor = new Backdoor(field);
    this.carpets = new Carpets(field);
    this.crows = new Crows(field);
    this.tea = new TeaTime(field);
    this.slips = new Slips(field);
    // One belongs where one looks as if one did
    this.sled = new Sledge({ ...field, charOf: (id) => field.charOf(id, this.bodies.worn.get(id)?.skin) });
    this.sweep = new Collection(field, quiet("sweep"));
    this.manners = new Manners(field);
    this.leaps = new Leaps(field, season);
    this.leftovers = new Leftovers(field, season);
    this.digits = new YearMochi(field, () => festive(season()));
    this.daruma = new Resolutions(field, () => festive(season()));
  }

  /** What people who hold on to `id` are in, if it is one of ours. */
  carrier(id: number): { carries(w: Body): boolean; left(id: number): void } | null {
    if (id === ENGINE_ID) return this.project;
    return id === CoatWalk.ID ? this.coat : id === GreatToad.ID ? this.toad : id === Snowball.ID ? this.ball : id === AntTrain.ID ? this.ants : id === PairFlight.ID ? this.duo : id === EndlessNight.ID ? this.needle : id === HouseWalk.ID ? this.legs : id === SLED_ID ? this.sled.hold : null;
  }

  ask(w: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.k === "borrow") this.race.ask(w, msg, clockSec, now);
    else if (msg.k === "roll") this.register.here(w, clockSec, now);
    else if (msg.k === "cheer") this.cheers.ask(w, msg.a ?? 0, now);
    else if (msg.k === "project") this.project.ask(w, msg, now);
    else if (msg.k === "swap") this.bodies.ask(w, msg, now);
    else if (msg.k === "coat" || msg.k === "toad" || msg.k === "ball" || msg.k === "ants" || msg.k === "duo" || msg.k === "legs") this[msg.k].ask(w, msg, now);
    else if (msg.k === "head") this.heads.ask(w, msg, now);
    else if (msg.k === "puff") this.puffs.ask(w, msg, now);
    else if (msg.k === "bean") this.setsubun.ask(w, msg, clockSec, now);
    else if (msg.k === "stilt") this.stilts.ask(w, msg, now);
    else if (msg.k === "smell") this.smells.ask(w, msg, now);
    else if (msg.k === "root") this.root.ask(w, msg, clockSec, now);
    else if (msg.k === "eat") this.appetite.ask(w, msg, clockSec, now);
    else if (msg.k === "knock") this.doors.ask(w, msg, clockSec, now);
    else if (msg.k === "mark") this.marking.ask(w, msg, clockSec, now);
    else if (msg.k === "brink") this.borders.ask(w, msg, now);
    else if (msg.k === "clonk") this.moon.ask(w, msg, clockSec, now);
    else if (msg.k === "still") this.instants.ask(w, msg, clockSec, now);
    else if (msg.k === "needle") this.needle.askAt(w, msg, clockSec, now);
    else if (msg.k === "yule") this.yule.ask(w, msg, clockSec, now);
    else if (msg.k === "qi") this.qi.ask(w, msg, clockSec);
    else if (msg.k === "tty") this.tty.ask(w, msg, now);
    else if (msg.k === "hand") this.hands.ask(w, msg, clockSec, now);
    else if (msg.k === "quake") this.cracks.ask(w, msg, clockSec, now);
    else if (msg.k === "ferry") this.ferry.ask(w, msg, now);
    else if (msg.k === "mind") this.minds.ask(w, msg, now);
    else if (msg.k === "dream") this.dreamer.ask(w, msg, now);
    else if (msg.k === "turn") this.turnover.ask(w, msg, now);
    else if (msg.k === "panic") this.panic.ask(w, msg, clockSec, now);
    else if (msg.k === "knife") this.knives.ask(w, msg, now);
    else if (msg.k === "back") this.backdoor.ask(w, msg, now);
    else if (msg.k === "carpet") this.carpets.ask(w, msg, clockSec, now);
    else if (msg.k === "crow") this.crows.ask(w, msg, clockSec, now);
    else if (msg.k === "tea") this.tea.ask(w, msg, now);
    else if (msg.k === "slip") this.slips.ask(w, msg, clockSec, now);
    else if (msg.k === "sled") this.sled.ask(w, msg, now);
    else if (msg.k === "sweep") this.sweep.ask(w, msg, clockSec, now);
    else if (msg.k === "after") this.manners.ask(w, msg, now);
    else if (msg.k === "leap") this.leaps.ask(w, msg, now);
    else if (msg.k === "past") this.leftovers.ask(w, msg, now);
    else if (msg.k === "digits") this.digits.ask(w, msg, clockSec, now);
    else if (msg.k === "daruma") this.daruma.ask(w, msg, now);
  }

  tick(dt: number, clockSec: number, now: number): void {
    this.eve.tick(clockSec);
    this.bodies.tick(now);
    this.register.tick(clockSec);
    this.cheers.tick(now);
    this.race.tick(now);
    this.project.tick(dt, now);
    this.coat.tick(dt, now);
    this.toad.tick(dt, now);
    this.ball.tick(dt, now);
    this.heads.tick(now);
    this.puffs.tick(now);
    this.setsubun.tick(dt, clockSec, now);
    this.stilts.tick(now);
    this.ants.tick(dt, now);
    this.smells.tick(dt, now, clockSec);
    this.root.tick(clockSec);
    this.appetite.tick(clockSec, now);
    this.marking.tick(clockSec, now);
    this.duo.tick(dt, now);
    this.needle.tick(dt, now);
    this.instants.tick(now);
    this.yule.tick(clockSec, now);
    this.qi.tick(clockSec);
    this.legs.night(clockSec, now);
    this.legs.tick(dt, now);
    this.tty.tick(now);
    this.hands.tick(clockSec, now);
    this.trails.tick(now);
    this.cracks.tick(clockSec, now);
    this.ferry.tick(now);
    this.minds.tick();
    this.dreamer.tick(clockSec, now);
    this.turnover.tick(clockSec, now);
    this.panic.tick(clockSec, now);
    this.knives.tick(now);
    this.backdoor.tick(clockSec, now);
    this.carpets.tick(now);
    this.crows.tick(now);
    this.tea.tick(now);
    this.slips.tick(dt, clockSec, now);
    this.sled.tick(clockSec, now);
    this.sweep.tick(dt, clockSec, now);
    this.manners.tick(now);
    this.leaps.tick(now);
    this.digits.tick(clockSec, now);
    this.daruma.tick(now);
  }

  greet(now: number, clockSec: number): ToyEvent[] {
    return [...this.bodies.greet(now), ...this.toad.greet(), ...this.heads.greet(), ...this.puffs.greet(now), ...this.setsubun.greet(), ...this.stilts.greet(), ...this.root.greet(), ...this.appetite.greet(), ...this.marking.greet(), ...this.moon.greet(clockSec), ...this.yule.greet(clockSec), ...this.needle.greet(), ...this.legs.greet(), ...this.hands.greet(), ...this.trails.greet(), ...this.cracks.greet(), ...this.ferry.greet(), ...this.minds.greet(), ...this.dreamer.greet(), ...this.turnover.greet(), ...this.panic.greet(), ...this.knives.greet(), ...this.backdoor.greet(), ...this.carpets.greet(), ...this.crows.greet(), ...this.tea.greet(), ...this.slips.greet(clockSec, now), ...this.sled.greet(), ...this.sweep.greet(), ...this.manners.greet(now), ...this.leaps.greet(), ...this.leftovers.greet(), ...this.digits.greet(clockSec, now), ...this.daruma.greet()];
  }

  emptied(): void {
    for (const c of [this.coat, this.toad, this.ball, this.ants, this.duo, this.needle, this.legs, this.hands, this.cracks, this.ferry, this.minds, this.dreamer, this.turnover, this.panic, this.knives, this.backdoor, this.carpets, this.crows, this.tea, this.slips, this.sled, this.sweep, this.manners, this.leaps, this.leftovers, this.digits, this.daruma]) c.emptied();
  }

  left(id: number, now: number): void {
    this.bodies.left(id);
    this.cheers.left(id, now);
    this.race.left(id);
    this.project.left(id);
    this.coat.left(id);
    this.toad.left(id);
    this.ball.left(id);
    this.heads.left(id);
    this.puffs.left(id, now);
    this.setsubun.left(id);
    this.stilts.left(id);
    this.ants.left(id);
    this.smells.left(id);
    this.marking.left(id);
    this.duo.left(id);
    this.needle.left(id);
    this.borders.left(id);
    this.moon.left(id);
    this.instants.left(id);
    this.legs.left(id);
    this.tty.left(id);
    this.hands.left(id);
    this.trails.left(id);
    this.cracks.left(id);
    this.ferry.left(id);
    this.minds.left(id);
    this.turnover.left(id);
    this.panic.left(id);
    this.knives.left(id, now);
    this.backdoor.left(id, now);
    this.carpets.left(id);
    this.crows.left(id);
    this.slips.left(id);
    this.sled.left(id);
    this.sweep.left(id);
    this.manners.left(id, now);
    this.leaps.left(id);
    this.leftovers.left(id);
    this.digits.left(id);
    this.daruma.left(id);
  }
}
