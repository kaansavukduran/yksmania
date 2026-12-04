import type { WorkedExample } from "./guides/types";

export const closedTrackTitle = "Kapalı pistte bir tur";
export const closedTrackSolutionTitle = "Pistte başlangıca dönüş";
export const straightLength = 6;
export const turnRadius = 2;
const halfStraight = straightLength / 2;
const semicircle = Math.PI * turnRadius;
export const trackLength = 2 * (straightLength + semicircle);
export const trackStart = [0, turnRadius] as const;

export function trackPosition(progress: number): readonly [number, number] {
  if (progress === 0 || progress === 100) return trackStart;
  const travel = trackLength * progress / 100;
  if (travel <= halfStraight) return [travel, turnRadius];
  if (travel <= halfStraight + semicircle) {
    const angle = (travel - halfStraight) / turnRadius;
    return [halfStraight + turnRadius * Math.sin(angle), turnRadius * Math.cos(angle)];
  }
  if (travel <= halfStraight + semicircle + straightLength) {
    return [halfStraight - (travel - halfStraight - semicircle), -turnRadius];
  }
  if (travel <= trackLength - halfStraight) {
    const angle = (travel - halfStraight - semicircle - straightLength) / turnRadius;
    return [-halfStraight - turnRadius * Math.sin(angle), -turnRadius * Math.cos(angle)];
  }
  return [travel - trackLength, turnRadius];
}

export function closedTrackSample(progress: number) {
  const position = trackPosition(progress);
  return {
    position,
    distance: trackLength * progress / 100,
    displacement: Math.hypot(position[0] - trackStart[0], position[1] - trackStart[1]),
  };
}

const example: WorkedExample = {
  title: "Bir tur sonunda neden sıfır yer değiştirme var?",
  prompt: "Bir pist iki 6 m’lik doğru parçasından ve yarıçapı 2 m olan iki yarım çemberden oluşuyor. A’da başlayıp tekrar A’ya gelen bir koşucunun aldığı yol ve yer değiştirmesi nedir?",
  strategy: "Yol için iki düzü ve iki yarım yayı topla. Yer değiştirme için yalnız başlangıç ve bitişe bak.",
  steps: [
    { label: "Tur uzunluğunu bul", expression: "2 × 6 + 2 × (π × 2) = 12 + 4π m", explanation: "İki yarım yay bir tam çember uzunluğu oluşturur." },
    { label: "Başlangıç ile bitişi karşılaştır", expression: "A → A, Δx = 0 m", explanation: "Koşucu yürüdüğü yolu tamamlar. Konumu A’ya geri döner.", figureTitle: closedTrackSolutionTitle },
  ],
  answer: "Yol 12 + 4π m, yaklaşık 24,57 m. Yer değiştirme sıfırdır.",
  check: "Yol pozitifken aynı başlangıç ve bitiş koordinatları sıfır yer değiştirme verir.",
  pitfall: "Tam turdan sonra yer değiştirmeyi pist uzunluğuyla eşitlemek.",
};

export const closedTrackSupplement = {
  title: closedTrackTitle,
  figureTitle: closedTrackTitle,
  paragraphs: [
    "Pist, izlenen yörüngedir. İlerleme kaydırıcısı başlangıçtan itibaren gidilen pist payını gösterir. Düz çizgide ölçülen uzaklık için A’dan koşucunun o anki konumuna bak.",
    "A’ya ilk kez geri dönüldüğünde koşucu bir tam tur uzunluğu kadar yol almıştır. Başlangıç ve bitiş aynı noktada olduğu için yer değiştirme sıfırdır.",
  ],
  summary: "Tam turda yol pistin uzunluğu, yer değiştirme sıfırdır.",
  appendSection: true as const,
  examples: [example],
};
