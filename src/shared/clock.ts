/**
 * Marzullo-style min/max clock synchronizer (inspired by Spawn's `kernel:~road`).
 * Maintains a shrinking offset interval [minOffset, maxOffset] across a 16-slot
 * PING/PONG ring buffer with adaptive ping cadence (halves on congestion, backs off when stable).
 */
export class MarzulloClock {
  private minOffset = -Infinity;
  private maxOffset = Infinity;
  private slot = 0;
  private pingIntervalMs = 500;
  private lastPingAt = 0;
  // Valve GameNetworkingSockets PingTracker 3-sample trimmed-low RTT filter (zero allocations)
  private rtt0 = 0;
  private rtt1 = 0;
  private rtt2 = 0;
  private rttCount = 0;
  private rttIdx = 0;

  offsetMs = 0;
  rttMs = 0;
  synced = false;

  reset(): void {
    this.minOffset = -Infinity;
    this.maxOffset = Infinity;
    this.pingIntervalMs = 500;
    this.lastPingAt = 0;
    this.rtt0 = 0;
    this.rtt1 = 0;
    this.rtt2 = 0;
    this.rttCount = 0;
    this.rttIdx = 0;
    this.synced = false;
  }

  /** Returns next ping slot if it's time to send a PING, otherwise -1 */
  pollPing(now: number): number {
    if (now - this.lastPingAt < this.pingIntervalMs) return -1;
    this.lastPingAt = now;
    const s = this.slot;
    this.slot = (this.slot + 1) & 15;
    return s;
  }

  onPong(clientSendMs: number, serverTimeMs: number, clientRecvMs: number): void {
    const recvMs = Math.max(clientSendMs, clientRecvMs);
    const rtt = recvMs - clientSendMs;
    // Discard >2000ms outlier spikes once synced (Valve GNS PingTracker guard)
    if (this.synced && rtt > 2000) {
      this.pingIntervalMs = Math.max(250, this.pingIntervalMs * 0.5);
      return;
    }
    if (this.rttIdx === 0) this.rtt0 = rtt;
    else if (this.rttIdx === 1) this.rtt1 = rtt;
    else this.rtt2 = rtt;
    this.rttIdx = (this.rttIdx + 1) % 3;
    if (this.rttCount < 3) this.rttCount++;
    if (this.rttCount === 1) {
      this.rttMs = rtt;
    } else if (this.rttCount === 2) {
      this.rttMs = (this.rtt0 + this.rtt1) * 0.5;
    } else {
      // Average of the two lowest of 3 recent samples (rejects single high spike)
      const hi = this.rtt0 > this.rtt1 ? (this.rtt0 > this.rtt2 ? this.rtt0 : this.rtt2) : (this.rtt1 > this.rtt2 ? this.rtt1 : this.rtt2);
      this.rttMs = (this.rtt0 + this.rtt1 + this.rtt2 - hi) * 0.5;
    }

    // Upper bound on (server - client): serverTime - clientSend
    const upper = serverTimeMs - clientSendMs;
    // Lower bound on (server - client): serverTime - clientRecv
    const lower = serverTimeMs - recvMs;

    // If bounds contradict (clock drift / congestion spike), reset interval & halve ping cadence
    if (this.minOffset > upper + 1 || this.maxOffset + 1 < lower) {
      this.minOffset = lower;
      this.maxOffset = upper;
      this.pingIntervalMs = Math.max(250, this.pingIntervalMs * 0.5);
    } else {
      if (lower > this.minOffset) this.minOffset = lower;
      if (upper < this.maxOffset) this.maxOffset = upper;
      // Stable interval -> exponentially back off up to 4s
      this.pingIntervalMs = Math.min(4000, this.pingIntervalMs * 1.5);
    }

    this.offsetMs = (this.minOffset + this.maxOffset) * 0.5;
    this.synced = true;
  }

  /** Current estimated server time in ms */
  serverNow(localNow: number): number {
    return localNow + this.offsetMs;
  }
}
