import type { WorkedExample } from "./guides/types";

export const velocitySecantTitle = "İki konumdan ortalama hız";
export const velocitySecantSolutionTitle = "Kirişin eğimi −1 m/s";
export const velocityStartTimes = [1, 3] as const;

export function plottedPosition(time: number) {
  const u = time - 1;
  return 2 + u + u * (u - 3) * (u - 6) / 4;
}

export function intervalVelocity(startTime: number, endTime: number) {
  const startPosition = plottedPosition(startTime);
  const endPosition = plottedPosition(endTime);
  const elapsed = endTime - startTime;
  const change = endPosition - startPosition;
  return { startPosition, endPosition, elapsed, change, velocity: change / elapsed };
}

const example: WorkedExample = {
  title: "Konumlar pozitifken ortalama hız negatif olabilir mi?",
  prompt: "Konum-zaman grafiğinde cismin konumu 3 s anında 6 m ve 5 s anında 4 m. Bu zaman aralığında ortalama hızı nedir?",
  strategy: "Son konumdan ilk konumu çıkar. Yönü bu farkın işaretinden, büyüklüğü geçen zamana bölerek bul.",
  steps: [
    { label: "İki farkı bul", expression: "Δx = 4 − 6 = −2 m, Δt = 5 − 3 = 2 s", explanation: "Her iki konum da seçilen başlangıcın sağında olabilir. Konum azaldığı için farkın işareti negatiftir." },
    { label: "Kiriş eğimini oku", expression: "(−2 m) ÷ (2 s) = −1 m/s", explanation: "A ile B’yi bağlayan kiriş, hareketin seçili aralıktaki ortalama hızını verir.", figureTitle: velocitySecantSolutionTitle },
  ],
  answer: "Ortalama hız −1 m/s.",
  check: "İki konum noktası sağa doğru gidildikçe alçalır. Kirişin eğimi bu yüzden negatiftir.",
  pitfall: "4 m ve 6 m pozitif diye ortalama hızın da pozitif çıkmasını beklemek.",
};

export const velocitySecantSupplement = {
  title: velocitySecantTitle,
  figureTitle: velocitySecantTitle,
  paragraphs: [
    "Konum-zaman grafiğinde A ilk anı, B son anı gösterir. İki noktayı birleştiren doğru parçasına kiriş denir. Yatay fark Δt, düşey fark Δx olur. Kirişin eğimi Δx ÷ Δt, o aralığın ortalama hızıdır.",
    "Sürat için ilk ve son konumu bilmek tek başına yetmez. Hareketli arada yön değiştirmişse, tüm yolda gidilen parçaların uzunlukları gerekir. Ortalama süratin birimini çevirmek için m/s değerini 3,6 ile çarpıp km/sa bulabilirsin.",
  ],
  summary: "Ortalama hızın yönü Δx’in işaretidir. Kiriş eğimini iki eksenin birimleriyle hesapla.",
  appendSection: true as const,
  examples: [example],
};
