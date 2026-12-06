/**
 * Channel (town instance) assignment shared by the Bun server and the Cloudflare lobby Durable Object.
 *
 * One channel = one TownRoomEngine (one Durable Object on Cloudflare). Players are packed densely:
 * a new player joins the busiest channel that is still below the soft cap, and a new channel opens only
 * when every open channel is at the soft cap. An explicit `?ch=N` (friend link or sticky reconnect) is
 * honored while that channel is open and below the hard cap; requests for empty channels are re-packed
 * so nobody lands alone in an abandoned instance.
 */

export interface ChannelPolicy {
  /** Auto-assignment fills a channel up to this many active players. */
  softCap: number;
  /** Explicit joins are honored up to this many active players (the engine's maxPlayers). */
  hardCap: number;
  /** Highest channel number that may be opened. */
  maxChannels: number;
}

export const DEFAULT_CHANNEL_POLICY: ChannelPolicy = { softCap: 150, hardCap: 200, maxChannels: 64 };

/** Build a policy from config `tuning` (maxPlayers = hard cap) with sane clamping. */
export function channelPolicyFrom(tuning?: { maxPlayers?: number; channelSoftCap?: number; maxChannels?: number }): ChannelPolicy {
  const hardCap = Math.max(1, Math.floor(tuning?.maxPlayers ?? DEFAULT_CHANNEL_POLICY.hardCap));
  const softCap = Math.max(1, Math.min(hardCap, Math.floor(tuning?.channelSoftCap ?? Math.min(DEFAULT_CHANNEL_POLICY.softCap, hardCap))));
  const maxChannels = Math.max(1, Math.min(4096, Math.floor(tuning?.maxChannels ?? DEFAULT_CHANNEL_POLICY.maxChannels)));
  return { softCap, hardCap, maxChannels };
}

/** Parse a `?ch=` value; returns 0 when absent or invalid. */
export function parseChannel(raw: string | null | undefined, maxChannels: number): number {
  if (!raw || !/^\d{1,4}$/.test(raw)) return 0;
  const n = Number(raw);
  return n >= 1 && n <= maxChannels ? n : 0;
}

/**
 * Pick a channel. `loads` maps open channel -> current load (active players + pending reservations);
 * channels missing from the map (or with load 0) are treated as closed/empty.
 */
export function pickChannel(loads: ReadonlyMap<number, number>, requested: number, policy: ChannelPolicy): number {
  const { softCap, hardCap, maxChannels } = policy;
  if (requested >= 1 && requested <= maxChannels) {
    const load = loads.get(requested) ?? 0;
    if (load > 0 && load < hardCap) return requested;
  }
  // Densest open channel still below the soft cap (ties -> lowest number)
  let best = 0;
  let bestLoad = -1;
  for (const [ch, load] of loads) {
    if (ch < 1 || ch > maxChannels || load <= 0 || load >= softCap) continue;
    if (load > bestLoad || (load === bestLoad && ch < best)) {
      best = ch;
      bestLoad = load;
    }
  }
  if (best > 0) return best;
  // Everything open is at the soft cap: open the lowest unused channel
  for (let ch = 1; ch <= maxChannels; ch++) {
    if ((loads.get(ch) ?? 0) <= 0) return ch;
  }
  // All channels open and saturated: least loaded one (players beyond the hard cap become spectators)
  let minCh = 1;
  let minLoad = Infinity;
  for (let ch = 1; ch <= maxChannels; ch++) {
    const load = loads.get(ch) ?? 0;
    if (load < minLoad) {
      minLoad = load;
      minCh = ch;
    }
  }
  return minCh;
}

/** Durable Object name for a channel (channel 1 keeps the historical "main-town" name). */
export function channelObjectName(ch: number): string {
  return ch <= 1 ? "main-town" : `main-town:ch${ch}`;
}
