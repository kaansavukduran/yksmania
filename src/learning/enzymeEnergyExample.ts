export const enzymeEnergyFigureTitle = "İki enerji yolunun ölçülerini karşılaştır";

const initial = 20;
const forwardUnassisted = 80;
const reverseUnassisted = 55;
const forwardCatalyzed = 35;
const peakUnassisted = initial + forwardUnassisted;
const final = peakUnassisted - reverseUnassisted;
const peakCatalyzed = initial + forwardCatalyzed;

export const enzymeEnergyExample = {
  initial,
  final,
  forwardUnassisted,
  reverseUnassisted,
  forwardCatalyzed,
  reverseCatalyzed: peakCatalyzed - final,
  peakUnassisted,
  peakCatalyzed,
  netChange: final - initial,
};
