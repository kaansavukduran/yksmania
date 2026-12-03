import type { WorkedExample } from "./guides/types";

export const fixedMirrorTitle = "Aynanın geçtiği sabit noktadan olası görüntüleri bul";
export const originSecantTitle = "Eğim değişirken iki kesişim ile teğeti ayır";

export function reflectionOnAxis(height: number) {
  const offsetSquared = 16 - height ** 2;
  if (offsetSquared < 0) return [];
  if (offsetSquared === 0) return [5];
  const offset = Math.sqrt(offsetSquared);
  return [5 - offset, 5 + offset];
}

export function originSecant(slope: number) {
  const length = Math.hypot(1, slope);
  const foot = { x: 10 / length ** 2, y: 10 * slope / length ** 2 };
  const distance = 10 * Math.abs(slope) / length;
  const margin = 36 - 64 * slope ** 2;
  if (margin < 0) return { foot, distance, points: [] };
  if (margin === 0) return { foot, distance, points: [foot] };
  const offset = Math.sqrt(margin) / length ** 2;
  const points = [-1, 1].map(sign => ({ x: foot.x + sign * offset, y: foot.y + sign * slope * offset }));
  return { foot, distance, points };
}

export const fixedMirrorExample: WorkedExample = {
  title: "Bir sabit nokta iki farklı aynaya izin verir",
  prompt: "Ayna doğrusu A(5; 3) noktasından geçiyor. P(1; 3) noktasının aynadaki görüntüsü x ekseni üzerinde. Olası iki görüntünün apsislerinin çarpımı nedir?",
  strategy: "Ayna üzerindeki A, P ve görüntüsüne eşit uzaklıktadır. A merkezli çemberi x ekseniyle kesiştir.",
  steps: [
    { label: "Sabit uzaklığı bul", explanation: "P ile A aynı yatay doğru üzerinde ve araları dört birim. Görüntünün A’ya uzaklığı da dört birimdir.", figureTitle: fixedMirrorTitle },
    { label: "Görüntünün x ekseninde olduğunu kullan", explanation: "Görüntü (x; 0). Yatay fark x − 5, dik fark 3.", expression: "(x − 5)² + 3² = 4²" },
    { label: "İki kökü çarp", explanation: "İki görüntü A’nın apsisinin iki yanında eşit uzaklıktadır.", expression: "(5 − √7)(5 + √7) = 25 − 7 = 18" },
  ],
  answer: "18",
  check: "A ile her aday arasındaki uzaklık 4. Her aday için P’yle arasındaki parçanın orta dikmesi A’dan geçer.",
  pitfall: "Aynanın eğimi verilmediği için olası iki görüntüyü de hesaba kat.",
};

export const originSecantExample: WorkedExample = {
  title: "Bir çemberi iki noktada kesen eğimleri bul",
  prompt: "Merkezi M(10; 0), yarıçapı 6 olan çemberi orijinden geçen y = mx doğrusu hangi m değerlerinde iki noktada keser?",
  strategy: "Merkezden doğruya dik uzaklığı bul ve yarıçaptan küçük al.",
  steps: [
    { label: "Doğruyu uzaklık hesabına hazırla", explanation: "y = mx doğrusu mx − y = 0 biçiminde yazılır. M noktasının bu doğruya uzaklığı 10|m| / √(1 + m²).", figureTitle: originSecantTitle },
    { label: "İki kesişimin sıkı eşitsizliğini kur", explanation: "Dik uzaklık yarıçapın altındaysa, dikmenin iki tarafında iki ayrı kesişim vardır. Her iki tarafın karesini al.", expression: "100m² < 36(1 + m²)" },
    { label: "Aralığı bul", explanation: "64m² < 36. Sınır değerler teğetlik verir.", expression: "−3/4 < m < 3/4" },
  ],
  answer: "−3/4 < m < 3/4",
  check: "m = 0 için iki nokta, m = 3/4 için tek nokta, m = 1 için ortak nokta yok.",
  pitfall: "Sınırda yalnız bir ortak nokta bulunduğundan aralığın uçlarını açık bırak.",
};
