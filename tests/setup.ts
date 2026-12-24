/** Before every test the dice are the same, so that a test that passes here passes on GitHub. `DICE=7 bun test` rolls others. */
import { beforeEach } from "bun:test";
import { mulberry32 } from "../src/client/interiorart/pixel";

beforeEach(() => {
  Math.random = mulberry32(Number(process.env.DICE ?? 1));
});
