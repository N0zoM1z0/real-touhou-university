/**
 * Rides (`rides.ts`): what both sides of the wire agree on. A ride is a number from 0 (on foot) to 15 that travels in
 * the spare bits of the direction byte. How it handles is up to the browser of whoever is riding; the server only
 * checks that nobody goes faster than `cap` or anywhere they cannot be.
 */
import type { Dir, VehicleKind } from "./protocol";

export const enum Ride {
  Foot = 0,
  Broom = 1,
  Scooter = 2,
  Orb = 3,
  Ufo = 4,
  Genjii = 5,
  Barrow = 6,
  Bowl = 7,
  Unzan = 8,
  Motorcycle = 9,
  /** Out on the lake in a rowboat (`transport.ts` does the rowing). */
  Boat = 10,
  // From here on nobody chooses them. Behind something, on water; on a roof
  Ski = 11,
  Roof = 12,
  /** In somebody's barrow; like the next one, only ever drawn. */
  Aboard = 13,
  /** On the back of somebody else's; never sent. */
  Pillion = 14,
  /** Hooked on behind somebody. */
  Tow = 15,
  // Never on the wire: our own two feet, but with some weight behind them
  /** In Suika's ring. */
  Feet = 16,
}

export interface RideSpec {
  key: string;
  name: string;
  /** The most the server will believe, in tiles a second. */
  cap: number;
  /** Can be over water. Whether it can stay there is another matter. */
  water: boolean;
  /** Cruising speed. */
  top: number;
  accel: number;
  /** How fast sideways motion dies away: low is a drift, high is on rails. */
  grip: number;
  /** How fast it stops by itself. */
  brake: number;
  /** Speed kept when it hits something. */
  bounce: number;
  /** At home in water, at this speed. */
  swim?: number;
  /** Turns corners at full speed while the trick lasts. */
  zigzag?: boolean;
  /** What `Space` does, for the button. */
  trick: string;
  hint: string;
  /** On the ride rack. */
  pitch: string;
  /** Said out loud when getting on. */
  hail: string;
  /** On the button that parks it. */
  park: string;
}

const FOOT: RideSpec = { key: "", name: "Foot", cap: 9.1, water: false, top: 4.2, accel: 0, grip: 0, brake: 0, bounce: 0, trick: "", hint: "", pitch: "", hail: "", park: "" };

export const RIDES: ReadonlyArray<RideSpec> = [
  FOOT,
  {
    key: "broom", name: "Magic broom", cap: 16, water: true, top: 7, accel: 12, grip: 2.1, brake: 3, bounce: 0.1,
    trick: "Dash", hint: "It drifts. Hold Space, let go, and it will cross water, as long as you do not stop.",
    pitch: "drifts, dashes, crosses water", hail: "Borrowing this. Until I die, da ze.", park: "Park broom",
  },
  {
    key: "scooter", name: "Kappa scooter", cap: 18, water: false, top: 7.2, accel: 15, grip: 10, brake: 6.5, bounce: 0.1,
    trick: "Steam", hint: "Hold Space to build up steam and let go in the green. Not after it.",
    pitch: "grips the road, runs on steam", hail: "Kappa steam, full ahead!", park: "Park scooter",
  },
  {
    key: "orb", name: "Yin-yang orb", cap: 17, water: false, top: 6.6, accel: 10, grip: 2.6, brake: 1.7, bounce: 1.12,
    trick: "Launch", hint: "It bounces, and every bounce is faster. Hold Space to pull back and let go.",
    pitch: "bounces off everything and enjoys it", hail: "The orb says it was my idea.", park: "Dismiss orb",
  },
  {
    key: "ufo", name: "Unidentified ride", cap: 17, water: true, top: 7.4, accel: 24, grip: 9, brake: 7, bounce: 0.1, zigzag: true,
    trick: "Blink", hint: "Nobody agrees on what it is. Hold Space, let go, and it turns corners at full speed.",
    pitch: "ask a friend what it looks like", hail: "What does it look like from over there?", park: "Lose UFO",
  },
  {
    key: "genjii", name: "Genjii", cap: 17, water: true, top: 2.4, accel: 3, grip: 5, brake: 4, bounce: 0, swim: 10.5,
    trick: "Old days", hint: "He is slow on land and has stories. In water he remembers how fast he used to be.",
    pitch: "an old turtle, very fast in water", hail: "Up you get, Genjii.", park: "Thank Genjii",
  },
  {
    key: "barrow", name: "Orin's barrow", cap: 13, water: false, top: 5.8, accel: 9, grip: 7, brake: 6, bounce: 0.2,
    trick: "Run", hint: "Hold Space and run into residents to scoop them up, or press E beside one. E again to tip everybody out. Friends climb in by themselves.",
    pitch: "room for three, no questions asked", hail: "Bring out your drowsy!", park: "Leave barrow",
  },
  {
    key: "bowl", name: "Tea bowl", cap: 14, water: true, top: 0.9, accel: 2, grip: 1.2, brake: 4, bounce: 0.5, swim: 6.6,
    trick: "Paddle", hint: "A needle for an oar. Hold Space and pull. Mind the time: you will not be small for ever.",
    pitch: "for the thumb-sized, on water only", hail: "To the capital!", park: "Leave bowl",
  },
  {
    key: "unzan", name: "Unzan", cap: 15, water: false, top: 6, accel: 9, grip: 4, brake: 4, bounce: 0.2,
    trick: "Punch", hint: "You are in the palm of his hand. Hold Space and he punches you onward. He is being gentle.",
    pitch: "a hand up, or a fist onward", hail: "Unzan says good day. He is shouting it.", park: "Thank Unzan",
  },
  {
    key: "motorcycle", name: "Byakuren's motorcycle", cap: 20, water: false, top: 11.5, accel: 7, grip: 5, brake: 0.8, bounce: 0.3,
    trick: "Preach", hint: "The fastest thing on the road. About the brakes: there is a sermon instead.",
    pitch: "very fast, no brakes to speak of", hail: "The road to enlightenment is a road!", park: "Park motorcycle",
  },
];

const TOW: RideSpec = { ...FOOT, key: "cushion", name: "Passenger", cap: 21, water: true, trick: "Cheer", park: "Let go" };
/** Under what the server believes of anybody on foot, once somebody has shoved them (`LocalPlayer.shove`). */
const FEET: RideSpec = { ...FOOT, key: "feet", name: "Feet", cap: 10.5, top: 3.9, accel: 11, grip: 5, brake: 5, bounce: 0.2, trick: "Charge" };
const BOAT: RideSpec = { ...FOOT, key: "boat", name: "Rowboat", cap: 15, water: true };
/** Further than this from whoever they hold on to, and a passenger is on foot as far as the server cares. */
export const TOW_REACH = 14;

/** How many residents fit behind one player. */
export const LOAD_MAX = 6;

/** How many can be picked with the ride key. */
export const RIDE_COUNT = RIDES.length;

export function rideSpec(ride: number): RideSpec {
  return RIDES[ride] ?? (ride === Ride.Tow ? TOW : ride === Ride.Boat ? BOAT : ride === Ride.Feet ? FEET : FOOT);
}

/** Flags beside the ride: something exciting is happening, or something has just gone wrong. */
export const TRICK_BOOST = 1;
export const TRICK_STALL = 2;

/** Direction (2 bits), ride (4) and trick flags (2). */
export function packDir(dir: Dir, ride: number, trick = 0): number {
  return (dir & 3) | ((ride & 15) << 2) | ((trick & 3) << 6);
}
export function rideOf(byte: number): VehicleKind {
  return ((byte >> 2) & 15) as VehicleKind;
}
export function trickOf(byte: number): number {
  return (byte >> 6) & 3;
}
