export const pointShadowSolutionTitle = "Örnekte kaynak, disk ve perde";

export function pointShadowDiameter(sourceToDisc: number, sourceToScreen: number, discRadius: number) {
  return 2 * discRadius * sourceToScreen / sourceToDisc;
}
