import type { WorkedExample } from "./guides/types";

export const functionTransformationTitle = "Grafik dönüşümü koordinatın eski konumunu izler";

const compareScale: WorkedExample = {
  title: "İç ve dış çarpan aynı noktayı nereye götürür?",
  prompt: "f grafiğinde P(1; 1) var. Başlangıç tanım aralığı (−2; 3]. f(2x) ve 2f(x) grafiklerinde P’ye karşılık gelen noktaları ve yeni tanım aralıklarını bul.",
  strategy: "Aynı eski nokta için önce x veya y koordinatlarından hangisinin değiştiğine karar ver.",
  steps: [
    { label: "İç çarpan girişe uygulanır", expression: "2x = 1 → x = 0,5", explanation: "f, eski girdisi 1’i ancak yeni x = 0,5 iken alır. Çıktı yine 1. Çizimde f(2x) kuralına ilerle ve P(1; 1)’in görüntüsünü oku.", figureTitle: functionTransformationTitle },
    { label: "Dış çarpan çıktıyı değiştirir", expression: "2f(1) = 2 · 1 = 2", explanation: "Girdi 1 olarak kalır. Nokta (1; 2) olur. Çizimde 2f(x) kuralını aç ve x koordinatının yerinde kaldığını gözle." },
    { label: "Açık ve kapalı uçları izle", expression: "−2 < 2x ≤ 3 → −1 < x ≤ 1,5", explanation: "İç çarpan tanım aralığını yarıya indirir. Dış çarpan başlangıçta geçerli x değerlerini değiştirmez." },
  ],
  answer: "f(2x) için (0,5; 1) ve (−1; 1,5]. 2f(x) için (1; 2) ve (−2; 3].",
  check: "Yeni iç grafikte 2 · 0,5 = 1 eski girdi. Yeni dış grafikte 2 · 1 = 2 yeni çıktı.",
  pitfall: "f(2x) için eski noktayı yatayda iki kat uzağa koyma. Yeni x’i bulmak için 2x’i eski x’e eşitle.",
};

export const functionTransformationSupplement = {
  title: functionTransformationTitle,
  figureTitle: functionTransformationTitle,
  paragraphs: [
    "Kesik başlangıç grafiği x = −2’de açık, x = 3’te dolu. Grafikteki bir P noktasını sürgüyle seç ve aşağıdaki kuralı sırayla uygula. P’nin x’i girdiyi, y’si f(x) çıktısını gösterir.",
    "f(2x) eski girdi x₀’a 2x = x₀ iken ulaşır, bu yüzden yeni x = x₀/2. 2f(x) yalnız çıktıyı ikiye katlar. f(−x) ise açık olan sol ucu sağa, dolu olan sağ ucu sola taşır. Açık uç, yeni sağ uçta da aralığa dahil değildir.",
  ],
  summary: "f(x−a) x’i a kadar, f(x)+b y’yi b kadar taşır. İçteki k için x → x/k (k ≠ 0), dıştaki k için y → ky. f(−x) y ekseninde, −f(x) x ekseninde yansıma verir. Aralığın uçlarının açık veya kapalı oluşunu her uçla birlikte taşı.",
  examples: [compareScale],
};
