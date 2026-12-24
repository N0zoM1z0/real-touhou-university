/** How often each resident has come back from the dead, by the number of their look. Their next life has another number. */
export const lives = new Map<number, number>();
export const pidOf = (skin: number): number => 9 + skin * 9 + (lives.get(skin) ?? 0) * 1000;

/** Whoever is still waiting to hear from the glove, longest first. */
export const waiting: Array<(answer: number) => void> = [];
