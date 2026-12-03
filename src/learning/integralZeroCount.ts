import type { WorkedExample } from "./guides/types";

export const integralZeroCountTitle = "Türev alanlarından fonksiyonun köklerini bul";
export const derivativeAreas = [4, -2, 3, -7, 4] as const;
export const intervalWidth = 2;

export function accumulatedValues(start: number) {
  const values = [start];
  for (const area of derivativeAreas) values.push(values[values.length - 1] + area);
  return values;
}

export function integralZeros(start: number) {
  const values = accumulatedValues(start);
  const zeros = values.flatMap((value, index) => value === 0 ? [index * intervalWidth] : []);
  for (const [index, area] of derivativeAreas.entries()) {
    const left = values[index];
    const right = values[index + 1];
    if (left * right >= 0) continue;
    const share = -left / area;
    const distance = share <= 0.5 ? Math.sqrt(2 * share) : 2 - Math.sqrt(2 * (1 - share));
    zeros.push(index * intervalWidth + distance);
  }
  return zeros.sort((a, b) => a - b);
}

export function accumulatedSamples(start: number) {
  const values = accumulatedValues(start);
  // Each triangular region accumulates quadratically on either side of its midpoint.
  return derivativeAreas.flatMap((area, index) => Array.from({ length: 17 }, (_, sample) => {
    const offset = sample / 8;
    const share = offset <= 1 ? offset ** 2 / 2 : 1 - (2 - offset) ** 2 / 2;
    return [index * intervalWidth + offset, values[index] + area * share] as const;
  }));
}

export const integralZeroCountExample: WorkedExample = {
  title: "Biriken alan işareti kaç kez değiştirir?",
  prompt: "Beş ardışık aralıkta f′ kesintisiz olarak sırasıyla eksenin üstünde, altında, üstünde, altında ve üstünde. İşaretli alanlar +4, −2, +3, −7 ve +4, ilk noktada f(0) = −1. Kapalı aralıkta f’nin kaç farklı kökü var?",
  strategy: "İşaretli alanları başlangıç değerine sırayla ekle. Her aralıkta f’nin artış veya azalış yönünü bilerek uç değerlerin işaretini karşılaştır.",
  steps: [
    { label: "Uç değerleri sırayla hesapla", explanation: "Başlangıç −1. Biriken değerler 3, 1, 4, −3 ve 1.", figureTitle: integralZeroCountTitle },
    { label: "Kök bulunan aralıkları belirle", explanation: "−1’den 3’e, 4’ten −3’e ve −3’ten 1’e geçerken işaret tersine döner. f bu parçaların her birinde tek yönlü değişir, bu yüzden her birinde yalnız bir kök vardır." },
    { label: "Uç değerleri ayrıca denetle", explanation: "Bu örnekte sınırda sıfır yok. Bir sınır sıfır olsaydı, onu iki komşu aralık için bir kez sayardık." },
  ],
  answer: "3 farklı kök",
  check: "Son değer −1 + 4 − 2 + 3 − 7 + 4 = 1. Köklerin sayısı için ara değerler de gerekli.",
  pitfall: "f′ eksene değdiğinde f’nin değeri sıfır olmak zorunda değildir. Kök için f’yi denetle.",
};
