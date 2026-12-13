import type { WorkedExample } from "./guides/types";

export const guyWireTitle = "Direk büyürken hangi oranlar aynı kalır?";
export type WireCorner = "A" | "C";
export type WireSide = "AB" | "BC" | "AC";
export const wireSizes = [2, 3, 4] as const;

export function guyWire(corner: WireCorner, k: number) {
  if (!wireSizes.some(value => value === k)) throw new RangeError("Bu boyda direk yok.");
  const units = { AB: 4, BC: 3, AC: 5 };
  const lengths = { AB: k * units.AB, BC: k * units.BC, AC: k * units.AC };
  const opposite = corner === "A" ? "BC" : "AB";
  const adjacent = corner === "A" ? "AB" : "BC";
  const ratio = (name: string, numerator: WireSide, denominator: WireSide) => ({
    name: name + " " + corner,
    sides: numerator + "/" + denominator,
    value: lengths[numerator] + "/" + lengths[denominator],
    reduced: units[numerator] + "/" + units[denominator],
  });
  const ratios = [
    ratio("sin", opposite, "AC"), ratio("cos", adjacent, "AC"),
    ratio("tan", opposite, adjacent), ratio("cot", adjacent, opposite),
  ];
  return { corner, k, lengths, opposite, adjacent, ratios } as const;
}

export type WireReading = ReturnType<typeof guyWire>;

export function sideFeedback(row: WireReading, side: WireSide) {
  if (side === "AC") return "AC dik açının karşısında. Bu kenar hipotenüs. İki dik kenardan birini seç.";
  if (side === row.adjacent) return side + ", " + row.corner + " köşesine değiyor. Bu yüzden komşu dik kenar.";
  return row.opposite + " karşı, " + row.adjacent + " komşu dik kenar. AC hipotenüs.";
}

const wireExample: WorkedExample = {
  title: "Daha uzun bir direk için bağlantı noktası",
  prompt: "Yatay zeminde A bağlantı noktası ile B direk tabanı arası 8 m. Düşey direğin tepesi C, yüksekliği 6 m. Aynı A açısını koruyarak 12 m yüksekliğinde bir direk kurarsan AB ve gergin AC halatı kaç metre olmalı?",
  strategy: "İki dik üçgende A açısı aynı. İki dik açı da eşit olduğundan üçgenler benzerdir. Büyüme katsayısını yüksekliklerden bul.",
  steps: [
    { label: "İlk halat", expression: "AC² = 8² + 6² = 100", explanation: "Halat dik açının karşısındadır. İlk uzunluğu 10 m." },
    { label: "Boyu değiştir", expression: "12 ÷ 6 = 2", explanation: "Aynı açıyı korumak için bütün uzunluklar iki katına çıkmalı." },
    { label: "Yeni uzunluklar", expression: "AB = 2 × 8 = 16 m, AC = 2 × 10 = 20 m", explanation: "Hem zemindeki uzaklık hem halat boyu iki katına çıktı." },
  ],
  answer: "Bağlantı noktası tabandan 16 m uzakta olmalı. Halat 20 m olur.",
  check: "tan A = 6/8 = 12/16 = 3/4. sin A = 6/10 = 12/20 = 3/5.",
  pitfall: "Yalnız direği uzatıp AB’yi 8 m bırakmak. Bu durumda tan A, 12/8 olur ve açı değişir.",
};

export const guyWireSupplement = {
  title: guyWireTitle, figureTitle: guyWireTitle, appendSection: true as const, examples: [wireExample],
  paragraphs: [
    "Yatay zemine dik bir direği gergin bir halatla sabitle. Direğin tabanı B, tepesi C, halatın yere bağlandığı nokta A. Dik açı B’de olduğundan AC hipotenüstür.",
    "A veya C açısını seç. Seçtiğin köşeye değmeyen kenar karşı kenardır. O köşeye değen iki kenardan hipotenüsü ayırınca komşu dik kenar kalır.",
    "Önce aynı köşeden bakarak direk boyunu değiştir. Bütün kenarlar aynı katsayıyla büyüdüğü için oranlarda ortak çarpan sadeleşir. Ardından boyu sabit tutup öteki köşeye geç. Karşı ile komşu nasıl değişti?",
  ],
  summary: "A’dan bakınca karşı BC, komşu AB. C’den bakınca karşı AB, komşu BC. Hipotenüs hep AC. sin A = cos C ve tan A = cot C.",
};
