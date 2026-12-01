export const gardenAreaTitle = "24 metre çitle en büyük alanı bul";
export const fenceLength = 24;
export const maxGardenDepth = fenceLength / 2;
export const optimalGardenDepth = fenceLength / 4;

export function gardenAt(depth: number) {
  const width = fenceLength - 2 * depth;
  return { depth, width, area: depth * width, slope: fenceLength - 4 * depth };
}
