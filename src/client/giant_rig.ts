/** Made by `scripts/build_giant_rig.py`: where each part is on the sheet, and where it goes on the statue. */
export type Part = readonly [sx: number, sy: number, w: number, h: number, x: number, y: number];
export const RIG_W = 98;
export const RIG_H = 148;
export const RIG = {
  chest: [0, 0, 54, 63, 22, 0],
  sChest: [55, 0, 46, 63, 26, 0],
  plinth: [102, 0, 98, 61, 0, 87],
  upL: [201, 0, 20, 37, 8, 18],
  upR: [222, 0, 20, 37, 70, 18],
  foreL: [0, 64, 21, 37, 3, 47],
  foreR: [22, 64, 20, 37, 74, 47],
  sUpFar: [43, 64, 20, 37, 8, 18],
  sForeFar: [64, 64, 21, 37, 3, 47],
  head: [86, 64, 34, 32, 32, 2],
  sHead: [121, 64, 34, 32, 32, 2],
  shinL: [156, 64, 23, 28, 22, 84],
  shinR: [180, 64, 23, 28, 53, 84],
  sShin: [204, 64, 23, 28, 22, 84],
  sShinFar: [228, 64, 23, 28, 22, 84],
  thighL: [0, 102, 16, 23, 27, 66],
  thighR: [17, 102, 16, 23, 55, 66],
  sThigh: [34, 102, 16, 23, 27, 66],
  sThighFar: [51, 102, 16, 23, 27, 66],
  banner: [68, 102, 82, 23, 8, 1],
  hips: [151, 102, 36, 19, 31, 56],
  sHips: [188, 102, 32, 19, 33, 56],
  plaster: [221, 102, 11, 5, 1, 2],
} as const satisfies Record<string, Part>;
