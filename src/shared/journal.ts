/**
 * Bidirectional delta ring journal (inspired by Spawn's `kernel:moment`).
 * Supports O(1) push, backward walk (undo / rollback), and forward walk (redo / replay)
 * within a bounded capacity.
 */
export interface JournalEntry<T> {
  label: string;
  ts: number;
  before: T;
  after: T;
}

export class DeltaJournal<T> {
  private entries: JournalEntry<T>[] = [];
  private cursor = 0; // points right after the latest applied entry
  private readonly maxEntries: number;

  constructor(maxEntries = 128) {
    this.maxEntries = maxEntries;
  }

  push(label: string, before: T, after: T): void {
    // Drop any redo tail
    if (this.cursor < this.entries.length) {
      this.entries.length = this.cursor;
    }
    this.entries.push({ label, ts: performance.now(), before, after });
    if (this.entries.length > this.maxEntries) {
      this.entries.shift();
    }
    this.cursor = this.entries.length;
  }

  canUndo(): boolean {
    return this.cursor > 0;
  }

  canRedo(): boolean {
    return this.cursor < this.entries.length;
  }

  undo(): JournalEntry<T> | null {
    if (!this.canUndo()) return null;
    this.cursor--;
    return this.entries[this.cursor];
  }

  redo(): JournalEntry<T> | null {
    if (!this.canRedo()) return null;
    const entry = this.entries[this.cursor];
    this.cursor++;
    return entry;
  }

  clear(): void {
    this.entries.length = 0;
    this.cursor = 0;
  }

  get size(): number {
    return this.entries.length;
  }
}
