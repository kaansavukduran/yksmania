import type { WorkedExample } from "./guides/types";

export const areaRatioTitle = "Parabol bölgesinde iki parçanın oranını izle";
export const areaRatioExampleTitle = "Üçgen alanından kalan bölgeyi bul";
export const trigProjectionTitle = "Aynı ışındaki iki dik üçgeni karşılaştır";
export const trigProjectionExampleTitle = "İki uzunluk toplamının oranını kur";

export const ratioWidth = 3;
export const ratioHeight = 4;

export function areaRatioModel(a: number) {
  const curve = (x: number) => a * x ** 2 + ratioHeight;
  const line = (x: number) => ratioHeight * (1 - x / ratioWidth);
  const lowerArea = ratioWidth * ratioHeight / 2;
  const totalArea = a * ratioWidth ** 3 / 3 + ratioHeight * ratioWidth;
  const upperArea = totalArea - lowerArea;
  return { curve, line, lowerArea, totalArea, upperArea, ratio: upperArea / lowerArea };
}

export const triangleRadius = 2;

export function trigProjectionModel(degrees: number) {
  const angle = degrees * Math.PI / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const x = triangleRadius * cos;
  const y = triangleRadius * sin;
  const tangentHeight = triangleRadius * sin / cos;
  const rayDifference = triangleRadius / cos - triangleRadius;
  const horizontalDifference = triangleRadius - x;
  return { x, y, tangentHeight, rayDifference, horizontalDifference, ratio: 1 / cos };
}

export const areaRatioExample: WorkedExample = {
  title: areaRatioExampleTitle,
  prompt: "0 ≤ x ≤ 3 için y = ax² + 4 ile x ekseni arasındaki bölgeyi (0, 4) ve (3, 0) noktalarından geçen doğru ayırıyor. Üst parça alt parçanın 4 katıysa a kaçtır?",
  strategy: "Doğrunun altındaki parçayı üçgen olarak hesapla. Üst alanı, parabolün altındaki toplamdan çıkararak yaz.",
  steps: [
    { label: "Alt parçayı bul", explanation: "Üçgenin yatay kenarı 3, düşey kenarı 4. Alan 3 × 4/2 = 6.", figureTitle: areaRatioTitle },
    { label: "Toplamdan alt parçayı çıkar", explanation: "∫₀³(ax² + 4) dx = 9a + 12. Üst alan 9a + 6." },
    { label: "İstenen oranı kur", explanation: "9a + 6 = 4 × 6. Buradan 9a = 18, yani a = 2." },
  ],
  answer: "a = 2. Üst alan 24, alt alan 6 birim².",
  check: "Toplam 30 birim². Üst alan 30 − 6 = 24.",
  pitfall: "4 kat koşulu toplamın alta oranı için verilmemiştir. Üst alanı ayır.",
};

export const trigProjectionExample: WorkedExample = {
  title: trigProjectionExampleTitle,
  prompt: "Yarıçapı 2 olan yarım çemberde OA yatay yarıçap. O’dan 45° ile çıkan ışın çemberi C’de, A’daki dikmeyi B’de kesiyor. D, C’nin OA üzerindeki dik izdüşümü. (AB + BC)/(CD + DA) kaçtır?",
  strategy: "İki dik üçgenin açısı ortaktır. Aynı yatay ve eğik uzunlukların büyüme katsayısını bul.",
  steps: [
    { label: "Dik uzunlukları karşılaştır", explanation: "Benzer OAB ve ODC üçgenlerinde AB/CD = OA/OD. OD = 2 cos θ, OA = 2. O hâlde AB = CD/cos θ.", figureTitle: trigProjectionTitle },
    { label: "Kalan iki kenarı ilişkilendir", explanation: "OB = 2/cos θ ve OC = 2. BC = 2/cos θ − 2 = (2 − 2 cos θ)/cos θ = DA/cos θ." },
    { label: "Ortak katsayıyı al", explanation: "AB + BC = (CD + DA)/cos θ. θ = 45° için 1/cos 45° = √2." },
  ],
  answer: "√2.",
  check: "Yarıçap her uzunluğu aynı oranda değiştirir. Bölüm yalnız açıya bağlı kalır.",
  pitfall: "BC, OB’nin tamamı değildir. OC’yi çıkarmadan oran kurma.",
};
