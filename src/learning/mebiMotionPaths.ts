import type { WorkedExample } from "./guides/types";

type Point = readonly [number, number];
export const motionPathsTitle = "Üç yol, aynı yer değiştirme";
export const motionPathsSolutionTitle = "Yol ve yer değiştirme ayrı ölçülür";

export const pointsA: Point = [1, 2.5];
export const pointsB: Point = [5, 5.5];
export const motionPaths: readonly (readonly Point[])[] = [
  [pointsA, [1, 5.5], pointsB],
  [pointsA, [3, 2.5], [3, 1.5], [5, 1.5], pointsB],
  [pointsA, [1, 0.5], [5, 0.5], pointsB],
];

export function distanceAlongPath(path: readonly Point[]) {
  return path.slice(1).reduce((total, [x, y], i) => total + Math.hypot(x - path[i][0], y - path[i][1]), 0);
}

const pathsExample: WorkedExample = {
  title: "Köşeli yol ile yönlü farkı ayır",
  prompt: "A noktasından 3 m kuzeye, ardından 4 m doğuya giderek B’ye ulaşıyorsun. Alınan yol ve yer değiştirme büyüklüğü kaç metredir?",
  strategy: "Yol için yürüdüğün iki parçayı topla. Yer değiştirme için başlangıç ile bitişi birleştir.",
  steps: [
    { label: "Yolu topla", expression: "3 + 4 = 7 m", explanation: "Yürüyüşün iki parçası ayrı ayrı alınır." },
    { label: "Yönlü farkı bul", expression: "√(4² + 3²) = 5 m", explanation: "Yer değiştirme oku 4 m doğu ve 3 m kuzey bileşenine sahiptir.", figureTitle: motionPathsSolutionTitle },
  ],
  answer: "Yol 7 m, yer değiştirme büyüklüğü 5 m. Yer değiştirme kuzey ve doğu yönleri arasında kalır.",
  check: "A ile B arasındaki en kısa mesafe 5 m, yürüyüşün iki parçası toplam 7 m.",
  pitfall: "Alınan yolu hesaplarken kuzey ve doğu adımlarını topla. Yer değiştirme büyüklüğünde iki dik bileşeni Pisagor bağıntısıyla birleştir.",
};

export const motionPathsSupplement = {
  title: motionPathsTitle,
  figureTitle: motionPathsTitle,
  paragraphs: [
    "Yörünge, hareketin izlediği çizgidir. Alınan yol, o çizginin uzunluğudur. Birimi metredir ve yönü yoktur.",
    "Konum vektörü O’dan cismin bulunduğu noktaya çizilir. Yer değiştirme için son konumdan ilk konumu çıkar. Elde ettiğin ok doğrudan A’dan B’ye gider.",
    "Başladığın noktaya döndüğünde aldığın yol yürüdüğün turun uzunluğudur. İlk ve son konum aynı olduğu için yer değiştirmen sıfırdır.",
  ],
  summary: "Başlangıç A ve bitiş B değişmedikçe yer değiştirme aynı kalır. Güzergâh uzadığında alınan yol artar.",
  appendSection: true as const,
  examples: [pathsExample],
};
